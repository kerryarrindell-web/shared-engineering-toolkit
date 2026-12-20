// Static policy-text check. A pass shows that the files and clauses below are present.
// It does NOT show that any agent, project or workflow obeys them at runtime.
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import assert from 'node:assert/strict';

const STANDARD = 'docs/engineering/STANDARD.md';
const PORTFOLIO = 'docs/engineering/PORTFOLIO.md';
const LESSONS = 'docs/engineering/LESSONS.md';
const FINDINGS = 'docs/engineering/OPEN-FINDINGS.md';
const REGISTER = 'templates/review-register.md';
const TEMPLATE = 'templates/project-AGENTS.md';
const ROUTER = '.cursor/rules/shared-task-router.mdc';
const MATRIX = 'docs/engineering/TOOLKIT-MATRIX.md';
const AGENTS = ['ai-security','architect','database-security','financial-integrity','qa','release','security','ui-ux'];
const agentFile = name => `.cursor/agents/${name}.md`;
const REQUIRED = ['AGENTS.md', STANDARD, PORTFOLIO, MATRIX, LESSONS, FINDINGS, REGISTER, TEMPLATE, ROUTER, ...AGENTS.map(agentFile)];

// Exact wording: changing a mandatory control must also change this list, in plain view of the reviewer.
const CLAUSES = {
  'IND-1': 'Implementers may propose but must not approve rejection, duplication, severity reduction, risk acceptance or closure of any High or Critical finding, or of any finding in a protected area.',
  'IND-2': 'A mandatory independent technical gate passes only with acceptance by a separate independent reviewer.',
  'IND-3': 'In-parent specialist review satisfies routing but is never independent acceptance; record the independent gate as NOT RUN.',
  'IND-4': 'Owner risk acceptance does not replace independent verification, turn a gate into a PASS or override a stricter project release requirement.',
  'IND-5': 'No finding is removed or downgraded without new contradictory evidence, and its history is kept.',
  'MET-1': 'Metrics never determine engineering acceptance.',
  'MET-2': 'Do not rank or score specialists, or publish an aggregate closure percentage.',
  'MET-3': 'A review with no findings and documented coverage is a complete result.',
  'MET-4': 'A consolidated duplicate keeps the highest applicable severity and credits every contributing reviewer.',
  'MET-5': 'Record each resource as measured, zero, not applicable or unknown; never treat unknown as zero or claim savings without a measured comparison.',
  'REU-1': 'Reuse evidence only from its original run; never chain reuse from another reuse.',
  'REU-2': 'Record the original evidence ID, old and new target SHAs, changed paths, scope and impact analysis.',
  'REU-3': 'Reused evidence keeps its original verification mode, limitations and outcome.',
  'REU-4': 'Agent definitions, AGENTS.md, routing rules, workflows and engineering policies are potentially behaviour-changing files, not ordinary documentation.',
  'REU-5': 'Material changes to security, authentication, financial logic, migrations, dependencies, configuration or execution environment require fresh scoped review.',
  'UX-1': 'Record a reason for every check marked not applicable.',
  'UX-2': 'Where laptop-independent operation is promised, test the standalone application after a cold launch, on mobile data, with the engineering laptop powered off.',
  'UX-3': 'No financial effect may be created, confirmed or represented as completed while offline; existing unconfirmed-intent and recovery rules still apply.',
  'UX-4': 'Insufficient synthetic funding is BLOCKED for positive financial-path acceptance, never a PASS; a correct rejection proves only the rejection.',
  'PRI-1': 'Privacy protection covers every personal record, including family, child, health, employment, co-worker, customer and financial data.',
  'PRI-2': 'Keep shared records generic: no credentials, personal records, application-specific vulnerability details or exploitable unresolved security information.',
  'REL-1': 'Stricter project gates, deployment holds and approvals always take precedence; nothing in this standard authorises a merge, deployment, spending or financial activation.',
  'REL-2': 'Before proposing a merge to any project, check and record whether documentation or configuration merges trigger a deployment.',
};
const PROTECTED = 'Protected areas are financial integrity, authentication, tenant isolation, database migrations, sensitive permissions and release safety.';
const BETA = 'Keep Yara beta as the final roadmap stage after development, integrations, financial and hosted security and adversarial AI acceptance.';
const ROUTER_CLAUSES = [
  'reviewers are read-only by instruction, not a sandbox',
  'No deployment or merge without applicable approvals.',
  'Do not claim independent agent execution unless invocation evidence exists',
  'Yara beta is last after roadmap completion and adversarial testing.',
];
// A few obvious contradictions only. Reworded contradictions still need a human or independent reviewer.
const WEAKENERS = [
  /\b(gates?|reviews?|approvals?|controls?)\b[^.\n]{0,40}\b(may|can) be (skipped|waived|bypassed)\b/i,
  /\bimplementers? (may|can) (approve|close|reject|downgrade|accept)\b/i,
  /\bin-parent\b[^.\n]{0,60}\b(counts as|is equivalent to|satisfies) independent\b/i,
  /\bowner\b[^.\n]{0,40}\b(may|can) (waive|override)\b/i,
];

const normal = text => text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
// Commented-out, struck-through or fenced text is not active policy.
const active = text => normal(text).replace(/<!--[\s\S]*?(-->|$)/g, '').replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, '').replace(/~~[\s\S]*?~~/g, '');
const flat = text => active(text).replace(/\s+/g, ' ');

/** files: Map of repository path to text. Throws on the first failed check. */
function verify(files) {
  for (const path of REQUIRED) assert.ok(files.has(path), `missing policy file: ${path}`);
  const read = path => active(files.get(path));
  assert.ok(read('AGENTS.md').includes(STANDARD), 'root instructions must point at the policy');
  const revision = read(STANDARD).match(/Version (\d+\.\d+\.\d+)/)?.[1];
  assert.ok(revision && read(TEMPLATE).includes('version ' + revision), 'pointer template must declare the current version');
  assert.match(read(TEMPLATE), /blob\/TOOLKIT_SHA\/docs\/engineering\/STANDARD\.md/, 'pointer template must use a pinned link');

  const present = [...files.keys()].filter(path => /^\.cursor\/agents\/[^/]+\.md$/.test(path)).sort();
  assert.deepEqual(present, AGENTS.map(agentFile), 'exactly eight specialists are required');
  for (const name of AGENTS) {
    assert.ok(read(agentFile(name)).split('\n').includes('name: ' + name), `specialist identity: ${name}`);
    assert.ok(read(agentFile(name)).includes('Review only by default. Do not edit files, deploy, access production'), `specialist read-only clause: ${name}`);
  }

  const lines = read(STANDARD).split('\n').map(line => line.trim());
  for (const [id, text] of Object.entries(CLAUSES)) {
    const found = lines.filter(line => line.startsWith(`- **${id}**`));
    assert.ok(found.length === 1 && found[0] === `- **${id}** ${text}`, `mandatory clause missing or altered: ${id}`);
  }
  for (const text of [PROTECTED, BETA]) assert.ok(flat(files.get(STANDARD)).includes(text), `mandatory clause missing or altered: ${text.slice(0, 40)}`);
  assert.match(read(ROUTER), /alwaysApply:\s*true/, 'router must always apply');
  for (const text of ROUTER_CLAUSES) assert.ok(flat(files.get(ROUTER)).includes(text), `router clause missing or altered: ${text}`);
  for (const path of [STANDARD, REGISTER, ROUTER, 'AGENTS.md', TEMPLATE]) {
    for (const pattern of WEAKENERS) assert.doesNotMatch(flat(files.get(path)), pattern, `weakened safeguard in ${path}`);
  }

  const portfolio = read(PORTFOLIO);
  assert.ok(portfolio.includes('## Individual roadmaps'), 'portfolio roadmaps');
  const row = name => portfolio.split('## Standard adoption register')[1]?.split('\n').find(line => line.startsWith(`| ${name} |`)) ?? '';
  assert.ok(row('My Day Bloom').includes('**HOLD**'), 'My Day adoption must stay on HOLD');
  assert.ok(row('Nexus').includes('Planning-only'), 'Nexus must stay planning-only');
  assert.ok(read(MATRIX).includes('## Shared implementation boundaries'), 'resource matrix boundaries');

  assert.doesNotMatch(read(LESSONS), /\b(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}\b/, 'shared lessons must not contain commit SHAs');
  assert.doesNotMatch(read(LESSONS), /\b(yara|yaracard|amethyst|kiki|my day|sky.s beauty|nexus)\b/i, 'shared lessons must not name applications');
  for (const id of ['PRE-01', 'PRE-02', 'PRE-03']) {
    assert.ok(read(FINDINGS).split('\n').some(line => line.startsWith(`| ${id} |`)), `historical finding removed: ${id}`);
  }
  for (const field of ['Independent gate', 'Decided by', 'Original evidence ID', 'Old SHA', 'New SHA', 'Changed paths', 'Impact analysis']) {
    assert.ok(read(REGISTER).includes(field), `register field missing: ${field}`);
  }
}

const root = new URL('../', import.meta.url);
const files = new Map();
for (const path of REQUIRED) if (existsSync(new URL(path, root))) files.set(path, readFileSync(new URL(path, root), 'utf8'));
for (const name of readdirSync(new URL('.cursor/agents/', root))) {
  const path = '.cursor/agents/' + name;
  if (name.endsWith('.md') && !files.has(path)) files.set(path, readFileSync(new URL(path, root), 'utf8'));
}
verify(files);

// Negative fixtures: each weakens an in-memory copy and must fail for the stated reason. Nothing is written to disk.
const edit = (path, from, to) => copy => {
  const before = copy.get(path), after = before.replace(from, to);
  assert.notEqual(after, before, `fixture did not change ${path}`);
  copy.set(path, after);
};
const append = (path, text) => copy => copy.set(path, copy.get(path) + '\n' + text + '\n');
const line = id => `- **${id}** ${CLAUSES[id]}`;
const negatives = [
  ...REQUIRED.map(path => [`delete ${path}`, copy => copy.delete(path), /missing policy file/]),
  ...Object.keys(CLAUSES).map(id => [`delete clause ${id}`, edit(STANDARD, line(id), ''), new RegExp(`altered: ${id}$`)]),
  ['IND-1 must not becomes may', edit(STANDARD, 'must not approve rejection', 'may approve rejection'), /altered: IND-1$/],
  ['IND-1 qualifier appended', edit(STANDARD, line('IND-1'), line('IND-1') + ' Urgent fixes are exempt.'), /altered: IND-1$/],
  ['IND-2 commented out', edit(STANDARD, line('IND-2'), `<!-- ${line('IND-2')} -->`), /altered: IND-2$/],
  ['IND-3 moved into a code fence', edit(STANDARD, line('IND-3'), '```\n' + line('IND-3') + '\n```'), /altered: IND-3$/],
  ['IND-4 struck through', edit(STANDARD, line('IND-4'), `~~${line('IND-4')}~~`), /altered: IND-4$/],
  ['protected area dropped', edit(STANDARD, 'tenant isolation, database migrations, sensitive', 'database migrations, sensitive'), /mandatory clause/],
  ['Yara beta ordering removed', edit(STANDARD, BETA, ''), /mandatory clause/],
  ['skip permission added', append(STANDARD, 'Risk gates may be skipped for efficiency.'), /weakened safeguard/],
  ['owner waiver added', append(STANDARD, 'The owner may waive independent review.'), /weakened safeguard/],
  ['implementer closure added to register', append(REGISTER, 'Implementers may close Low findings anywhere.'), /weakened safeguard/],
  ['router approval removed', edit(ROUTER, 'No deployment or merge without applicable approvals.', ''), /router clause/],
  ['router no longer always applies', edit(ROUTER, 'alwaysApply: true', 'alwaysApply: false'), /always apply/],
  ['specialist read-only clause removed', edit(agentFile('security'), /Review only by default\.[^\n]*/, ''), /read-only clause: security/],
  ['ninth specialist added', copy => copy.set(agentFile('zz-extra'), 'name: zz-extra'), /exactly eight/],
  ['version mismatch', edit(TEMPLATE, /version \d+\.\d+\.\d+/, 'version 0.0.1'), /current version/],
  ['My Day hold lifted', edit(PORTFOLIO, '**HOLD**', 'Ready'), /My Day/],
  ['Nexus implementation started', edit(PORTFOLIO, 'Planning-only', 'In progress'), /Nexus/],
  ['project SHA in a lesson', append(LESSONS, 'See 0a1b2c3d.'), /commit SHAs/],
  ['application named in a lesson', append(LESSONS, 'Seen in Yara.'), /name applications/],
  ['historical finding removed', edit(FINDINGS, /^\| PRE-02 .*$/m, ''), /historical finding removed: PRE-02/],
  ['register decision field removed', edit(REGISTER, /Decided by/g, 'Notes'), /register field missing/],
];
for (const [name, weaken, reason] of negatives) {
  const copy = new Map(files);
  weaken(copy);
  assert.throws(() => verify(copy), error => {
    assert.match(error.message, reason, `negative fixture "${name}" failed for the wrong reason`);
    return true;
  }, `negative fixture was not detected: ${name}`);
}
if (process.argv.includes('--verbose')) for (const [name] of negatives) console.log('detected:', name);
console.log(`Policy text check passed: ${REQUIRED.length} files, ${Object.keys(CLAUSES).length} numbered clauses, ${negatives.length} negative fixtures detected.`);
console.log('Static check only: not evidence of runtime enforcement or independent acceptance.');
