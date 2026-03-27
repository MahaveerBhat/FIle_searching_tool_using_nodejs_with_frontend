async function searchFiles(directory, pattern) {
  const response = await fetch(`/search?directory=${encodeURIComponent(directory)}&pattern=${encodeURIComponent(pattern)}`);
  if (!response.ok) throw new Error('Search failed');
  return response.json();
}

document.getElementById('searchForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const directory = document.getElementById('directory').value;
  const pattern = document.getElementById('pattern').value;
  const resultsDiv = document.getElementById('results');
  resultsDiv.textContent = 'Searching...';
  try {
    const files = await searchFiles(directory, pattern);
    if (files.length === 0) {
      resultsDiv.textContent = 'No files found.';
    } else {
      resultsDiv.innerHTML = '<b>Found files:</b><br>' + files.map(f => `<div class="file">${f}</div>`).join('');
    }
  } catch (err) {
    resultsDiv.textContent = 'Error: ' + err.message;
  }
});
