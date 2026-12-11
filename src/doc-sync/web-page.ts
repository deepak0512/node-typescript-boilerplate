/** The single static page served by the web UI. No external scripts or styles (CSP `default-src 'none'`). */
export const PAGE_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>doc-sync preview</title>
<style>
body{font-family:system-ui,sans-serif;max-width:48rem;margin:2rem auto;padding:0 1rem}
form{display:flex;gap:.5rem}input{flex:1;padding:.5rem}button{padding:.5rem 1rem}
pre{background:#f4f4f4;padding:1rem;overflow:auto;white-space:pre-wrap}
#error{color:#b00020}
</style>
</head>
<body>
<h1>doc-sync preview</h1>
<form id="form">
<label for="repo">GitHub repository</label>
<input id="repo" name="repo" placeholder="owner/repo" autocomplete="off" required>
<button id="submit" type="submit">Preview</button>
</form>
<p id="status" role="status"></p>
<p id="error" role="alert"></p>
<pre id="result" hidden></pre>
<script>
const form = document.getElementById('form');
const repo = document.getElementById('repo');
const statusEl = document.getElementById('status');
const errorEl = document.getElementById('error');
const result = document.getElementById('result');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  errorEl.textContent = '';
  result.hidden = true;
  statusEl.textContent = 'Loading...';
  try {
    const response = await fetch('/api/preview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ repo: repo.value.trim() }),
    });
    const data = await response.json();
    if (response.ok) {
      result.textContent = data.markdown;
      result.hidden = false;
    } else {
      errorEl.textContent = data.error;
    }
  } catch {
    errorEl.textContent = 'Request failed';
  } finally {
    statusEl.textContent = '';
  }
});
</script>
</body>
</html>
`;
