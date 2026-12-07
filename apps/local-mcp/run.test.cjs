const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const path = require('node:path');

test('reads the primary token through the configured store', () => {
  const output = execFileSync(process.execPath, [path.join(__dirname, 'dist/app.cjs')]);
  assert.equal(JSON.parse(output).value, '#336699');
  assert.equal(JSON.parse(output).name, 'primary');
});

test('accepts an explicit token name', () => {
  const output = execFileSync(process.execPath, [path.join(__dirname, 'dist/app.cjs'), 'primary']);
  assert.deepEqual(JSON.parse(output), { name: 'primary', value: '#336699' });
});

test('rejects an unknown token without printing a result', () => {
  const result = spawnSync(process.execPath, [path.join(__dirname, 'dist/app.cjs'), 'missing'], { encoding: 'utf8' });
  assert.equal(result.status, 1);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /Unknown token: missing/);
});
