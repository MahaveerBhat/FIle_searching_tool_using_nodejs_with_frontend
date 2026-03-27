const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 4000;

function searchFiles(dir, pattern, results = []) {
  let files;
  try {
    files = fs.readdirSync(dir);
  } catch {
    return results;
  }
  for (const file of files) {
    const fullPath = path.join(dir, file);
    let stat;
    try {
      stat = fs.statSync(fullPath);
    } catch {
      continue;
    }
    if (stat.isDirectory()) {
      searchFiles(fullPath, pattern, results);
    } else if (file.match(pattern)) {
      results.push(fullPath);
    }
  }
  return results;
}

app.use(express.static(__dirname));

app.get('/search', (req, res) => {
  const { directory = '.', pattern = '.*' } = req.query;
  let regex;
  try {
    regex = new RegExp(pattern);
  } catch {
    return res.status(400).json({ error: 'Invalid pattern' });
  }
  const files = searchFiles(directory, regex);
  res.json(files);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
