import assert from 'node:assert/strict';
import test from 'node:test';

import { normalizeAffUrl } from '../src/handlers/admin.js';

test('normalizeAffUrl 空值表示未设置', () => {
  assert.equal(normalizeAffUrl(''), '');
  assert.equal(normalizeAffUrl('   '), '');
  assert.equal(normalizeAffUrl(undefined), '');
  assert.equal(normalizeAffUrl(null), '');
});

test('normalizeAffUrl 接受 http(s) 绝对地址并去掉首尾空白', () => {
  assert.equal(normalizeAffUrl(' https://example.com/aff.php?aff=1 '), 'https://example.com/aff.php?aff=1');
  assert.equal(normalizeAffUrl('http://example.com'), 'http://example.com/');
});

test('normalizeAffUrl 拒绝非 http(s) 协议、相对地址和超长地址', () => {
  assert.equal(normalizeAffUrl('javascript:alert(1)'), null);
  assert.equal(normalizeAffUrl('data:text/html,hi'), null);
  assert.equal(normalizeAffUrl('/aff.php?aff=1'), null);
  assert.equal(normalizeAffUrl('example.com'), null);
  assert.equal(normalizeAffUrl('https://example.com/' + 'a'.repeat(1000)), null);
});
