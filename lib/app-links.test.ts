import assert from 'node:assert/strict';
import test from 'node:test';

import { fromWebAddress, toWebAddress } from './app-links';

test('turns a link into a web address that keeps the details after the #', () => {
  assert.equal(
    toWebAddress('eventworkboard://add?source=inventory&sourceId=a%20b&label=Chairs'),
    'https://st-boniface.github.io/events/#add?source=inventory&sourceId=a%20b&label=Chairs',
  );
  assert.throws(() => toWebAddress('unknown://add?name=x'));
});

test('reads the link back from the web address', () => {
  const link = 'chores://import?data=%7B%22title%22%3A%22A%20%23%201%3F%22%7D';
  assert.equal(fromWebAddress(toWebAddress(link), 'chores'), link);
});

test('ignores addresses without a link', () => {
  assert.equal(fromWebAddress('https://st-boniface.github.io/chores/', 'chores'), null);
  assert.equal(fromWebAddress('https://st-boniface.github.io/chores/#top', 'chores'), null);
});
