import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createInferenceRouter} from './router.mjs';

function setup(provider = 'mock', result = {text: 'ok', outputTokens: 2}) {
  const calls = [];
  const events = [];
  const infer = createInferenceRouter({
    app: 'salon',
    routes: {copy: {provider, model: 'fixture', maxInputBytes: 20, maxOutputTokens: 4, maxOutputBytes: 12}},
    send: async (...args) => {calls.push(args); return result;},
    audit: event => events.push(event)
  });
  return {calls, events, infer};
}

test('rejects an app mismatch and unknown route before any provider call', async () => {
  const {calls, infer} = setup();
  await assert.rejects(infer({app: 'yara'}, 'copy', {}), /denied/);
  await assert.rejects(infer({app: 'salon'}, 'toString', {}), /Unknown/);
  assert.equal(calls.length, 0);
});

test('enforces classification and UTF-8 size before hosted egress', async () => {
  const {calls, infer} = setup('hosted');
  await assert.rejects(infer({app: 'salon'}, 'copy', {classification: 'private', text: 'secret'}), /denied/);
  await assert.rejects(infer({app: 'salon'}, 'copy', {text: 'unknown'}), /Classification/);
  await assert.rejects(infer({app: 'salon'}, 'copy', {classification: 'public', text: '£'.repeat(11)}), /limit/);
  assert.equal(calls.length, 0);
});

test('routes locally, returns text only and logs metadata only', async () => {
  const {calls, events, infer} = setup('local');
  assert.equal(await infer({app: 'salon'}, 'copy', {classification: 'private', text: 'private sample'}), 'ok');
  assert.equal(calls[0][0].provider, 'local');
  assert.equal(calls[0][0].maxOutputTokens, 4);
  assert.deepEqual(events, [{app: 'salon', feature: 'copy', provider: 'local', outcome: 'success', outputTokens: 2}]);
});

test('rejects provider output over budget and does not fail over', async () => {
  const {calls, events, infer} = setup('mock', {text: 'oversize', outputTokens: 5});
  await assert.rejects(infer({app: 'salon'}, 'copy', {classification: 'synthetic', text: 'sample'}), /Inference failed/);
  assert.equal(calls.length, 1);
  assert.equal(events[0].outcome, 'failed');
});

test('rejects oversized text even when the adapter underreports tokens', async () => {
  const {infer, events} = setup('mock', {text: '£'.repeat(7), outputTokens: 1});
  await assert.rejects(infer({app: 'salon'}, 'copy', {classification: 'synthetic', text: 'sample'}), /Inference failed/);
  assert.deepEqual(events, [{app: 'salon', feature: 'copy', provider: 'mock', outcome: 'failed'}]);
});
