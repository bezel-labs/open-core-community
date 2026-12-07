const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

test('reads the primary token through the configured store', () => {
  const output = execFileSync(process.execPath, [path.join(__dirname, 'dist/app.cjs')]);
  assert.equal(JSON.parse(output).value, '#336699');
  assert.equal(JSON.parse(output).name, 'primary');
});
