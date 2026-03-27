const fs = require('fs');
const path = require('path');

function searchFiles(dir, pattern, results = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      searchFiles(fullPath, pattern, results);
    } else if (file.match(pattern)) {
      results.push(fullPath);
    }
  }
  return results;
}

// Usage: node search.js <directory> <pattern>
const [,, searchDir = '.', searchPattern = '.*'] = process.argv;
const regex = new RegExp(searchPattern);

try {
  const foundFiles = searchFiles(searchDir, regex);
  if (foundFiles.length === 0) {
    console.log('No files found.');
  } else {
    console.log('Found files:');
    foundFiles.forEach(f => console.log(f));
  }
} catch (err) {
  console.error('Error:', err.message);
}
