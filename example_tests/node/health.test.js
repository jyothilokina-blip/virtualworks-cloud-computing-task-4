// Put this file in a folder called test/ next to server.js, then run: npm test
// These tests do not need a database.
const test = require('node:test');
const assert = require('node:assert');
const app = require('../server');

async function get(path) {
  const server = app.listen(0); // 0 = any free port
  try {
    const { port } = server.address();
    return await fetch(`http://127.0.0.1:${port}${path}`);
  } finally {
    server.close();
  }
}

test('GET /health returns ok', async () => {
  const res = await get('/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(await res.text(), 'ok');
});

// Remove { todo: ... } when you write each test, so a failure really fails the run.
test('an unknown page returns 404', { todo: 'write this test' }, async () => {
  // TODO: use get('/does-not-exist') and check res.status
});

test('the home page works without a database', { todo: 'write this test' }, async () => {
  // TODO: the page should still answer with status 200 and mention the database
});
