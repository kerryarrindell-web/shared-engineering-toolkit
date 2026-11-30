import {readFileSync, readdirSync} from 'node:fs';
import assert from 'node:assert/strict';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const root = read('AGENTS.md');
const standard = read('docs/engineering/STANDARD.md');
const template = read('templates/project-AGENTS.md');
const required = ['ai-security','architect','database-security','financial-integrity','qa','release','security','ui-ux'];
assert.ok(root.includes('docs/engineering/STANDARD.md'), 'root instructions must point at the policy');
const revision = standard.match(/Version (\d+\.\d+\.\d+)/)?.[1];
assert.ok(revision && template.includes('version ' + revision), 'pointer template must declare the current version');
assert.match(template,/blob\/TOOLKIT_SHA\/docs\/engineering\/STANDARD\.md/);
const agents = readdirSync(new URL('../.cursor/agents/', import.meta.url)).filter(file => file.endsWith('.md')).sort();
assert.deepEqual(agents, required.map(agent => agent + '.md'));
for (const agent of required) {
  assert.ok(read('.cursor/agents/' + agent + '.md').split(/\r?\n/).includes('name: ' + agent), agent);
}
assert.match(read('.cursor/rules/shared-task-router.mdc'), /alwaysApply:\s*true/);
assert.ok(read('docs/engineering/PORTFOLIO.md').includes('## Individual roadmaps'));
assert.ok(read('docs/engineering/TOOLKIT-MATRIX.md').includes('## Shared implementation boundaries'));
console.log('Engineering standard, template version, eight agent identities and router discoverability pass.');
