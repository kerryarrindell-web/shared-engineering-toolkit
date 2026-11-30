import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createIsolatedInference} from './isolated-inference.mjs';

const routes = {explain: {
  provider:'mock', model:'fixture', maxInputBytes:80, maxOutputTokens:4, maxOutputBytes:32
}};
const example = {classification:'synthetic', text:'fixture'};

test('capabilities are confined to their issuing instance and revocable', async () => {
  const calls = [];
  const build = environment => createIsolatedInference({
    app:'rota', environment, routes, timeoutMs:500,
    adapter: async () => {calls.push(environment); return {text:'result',outputTokens:1};}
  });
  const testService = build('test');
  const other = build('other-test');
  const grant = testService.issue(['explain']);
  await assert.rejects(other.infer(grant, 'explain', example), /denied/);
  await assert.rejects(testService.infer({}, 'explain', example), /denied/);
  assert.equal(await testService.infer(grant, 'explain', example), 'result');
  testService.revoke(grant);
  await assert.rejects(testService.infer(grant, 'explain', example), /denied/);
  assert.deepEqual(calls, ['test']);
});

test('aborts and rejects an adapter running past its deadline', async () => {
  let observed;
  const service = createIsolatedInference({
    app:'rota',environment:'test',routes,timeoutMs:15,
    adapter: async (_policy,_input,signal) => {
      observed = signal;
      return new Promise(() => {});
    }
  });
  await assert.rejects(service.infer(service.issue(['explain']), 'explain', example), /Inference failed/);
  assert.equal(observed.aborted, true);
});
