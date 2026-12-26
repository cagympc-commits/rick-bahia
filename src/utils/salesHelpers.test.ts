import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatCountdown,
  getCheckoutTarget,
  getFocusAreaDetail,
  wrapIndex,
} from './salesHelpers';

test('formatCountdown formats minutes and seconds with zero padding', () => {
  assert.equal(formatCountdown(900), '15:00');
  assert.equal(formatCountdown(65), '01:05');
  assert.equal(formatCountdown(9), '00:09');
  assert.equal(formatCountdown(0), '00:00');
  assert.equal(formatCountdown(-42), '00:00');
  assert.equal(formatCountdown(125.9), '02:05');
});

test('getFocusAreaDetail returns matching area details and defaults safely', () => {
  const dinheiro = getFocusAreaDetail('dinheiro');
  assert.equal(dinheiro.id, 'dinheiro');
  assert.ok(dinheiro.summary.includes('abertura de caminhos'));

  const todas = getFocusAreaDetail('todas');
  assert.equal(todas.id, 'todas');
  assert.ok(todas.summary.includes('Livro da Capa Preta completo'));
});

test('getCheckoutTarget returns _blank when embedded in iframe', () => {
  assert.equal(getCheckoutTarget(true), '_blank');
  assert.equal(getCheckoutTarget(false), undefined);
});

test('wrapIndex cycles forward and backward within bounds', () => {
  assert.equal(wrapIndex(0, -1, 5), 4);
  assert.equal(wrapIndex(4, 1, 5), 0);
  assert.equal(wrapIndex(2, 1, 5), 3);
  assert.equal(wrapIndex(0, 1, 0), 0);
});
