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
const agentCopy = name => `templates/agents/${name}.md`;
const REQUIRED = ['AGENTS.md', STANDARD, PORTFOLIO, MATRIX, LESSONS, FINDINGS, REGISTER, TEMPLATE, ROUTER, ...AGENTS.map(agentFile), ...AGENTS.map(agentCopy)];

// Exact wording: changing a mandatory control must also change this list, in plain view of the reviewer.
const CLAUSES = {
  'IND-1': 'Implementers may propose but must not approve rejection, duplication, severity reduction, risk acceptance or closure of any High or Critical finding, or of any finding in a protected area.',
  'IND-2': 'A mandatory independent technical gate passes only with acceptance by a separate independent reviewer.',
  'IND-3': 'In-parent specialist review satisfies routing but is never independent acceptance; record the independent gate as NOT RUN.',
  'IND-4': 'Owner risk acceptance does not replace independent verification, turn a gate into a PASS or override a stricter project release requirement.',
  'IND-5': 'No finding is removed or downgraded without new contradictory evidence, and its history is kept.',
  'IND-6': 'The implementer is whoever wrote or directed the change, including the parent agent.',
  'IND-7': 'An independent reviewer did neither, works from its own context, forms its findings before seeing the implementer\'s conclusions, and leaves invocation or reviewer evidence.',
  'IND-8': 'An independent gate is mandatory when the project requires it or when the change materially affects a protected area; if no independent reviewer is available, it stays NOT RUN and dependent acceptance waits.',
  'IND-9': 'Material changes to the operating standard, verifier, router, specialist definitions, templates or adoption instructions require independent semantic review of the changed text and its effect on the whole policy; a passing static check is not a substitute.',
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
  'REU-6': 'For a mandatory independent gate, an independent reviewer must accept the reuse.',
  'REU-7': 'Failed gates and new findings always need fresh evidence.',
  'UX-1': 'Record a reason for every check marked not applicable.',
  'UX-2': 'Where laptop-independent operation is promised, test the standalone application after a cold launch, on mobile data, with the engineering laptop powered off.',
  'UX-3': 'No financial effect may be created, confirmed or represented as completed while offline; existing unconfirmed-intent and recovery rules still apply.',
  'UX-4': 'Insufficient synthetic funding is BLOCKED for positive financial-path acceptance, never a PASS; a correct rejection proves only the rejection.',
  'UX-5': 'Give every relevant promised user journey an explicit PASS, FAIL, BLOCKED or NOT RUN disposition, and record the reason for excluding any material journey; only PASS supports acceptance of that journey.',
  'PRI-1': 'Privacy protection covers every personal record, including family, child, health, employment, co-worker, customer and financial data.',
  'PRI-2': 'Keep shared records generic: no credentials, personal records, application-specific vulnerability details or exploitable unresolved security information.',
  'REL-1': 'Stricter project gates, deployment holds and approvals always take precedence; nothing in this standard authorises a merge, deployment, spending or financial activation.',
  'REL-2': 'Before proposing a merge to any project, check and record whether documentation or configuration merges trigger a deployment.',
  'REL-3': 'Additional CI consumption, recurring automation, paid resources, native builds and OTA releases each require explicit owner approval first; existing automatic checks on an approved change are not additional.',
};
const PROTECTED = 'Protected areas are financial integrity, authentication, tenant isolation, database migrations, sensitive permissions and release safety.';
const BETA = 'Keep Yara beta as the final roadmap stage after development, integrations, financial and hosted security and adversarial AI acceptance.';
const ROUTER_CLAUSES = [
  'The parent agent owns implementation; delegate independent reviews',
  'reviewers are read-only by instruction, not a sandbox',
  'No deployment or merge without applicable approvals.',
  'Do not claim independent agent execution unless invocation evidence exists',
  'Yara beta is last after roadmap completion and adversarial testing.',
];
// Whole table rows, so a field name in a comment or nearby prose does not count.
const REGISTER_LINES = [
  '| Reviewer and mode | Specialist or external reviewer; native independent, in-parent or external independent; invocation evidence |',
  '| Independent gate | Not required, PASS, FAIL, BLOCKED or NOT RUN |',
  '| Outcome | PASS, CONDITIONAL, FAIL, BLOCKED or NOT RUN, with limitations |',
  '| ID | Severity | Protected area | State | Credited reviewers | Evidence | Fix SHA and retest | Decided by |',
  '"Decided by" must not be the implementer where IND-1 applies. Reuse for a mandatory independent gate needs an independent acceptor under REU-6.',
  '| Journey | Disposition (PASS, FAIL, BLOCKED, NOT RUN) | Build and device | Evidence | Reason if excluded |',
  '| Original evidence ID | Original mode, limits and outcome | Old SHA | New SHA | Changed paths | Scope | Impact analysis | Independently accepted by |',
];
// A few obvious contradictions only, by design. Other rewordings will pass: IND-9 requires an independent semantic review.
const WEAKENERS = [
  /\b(gates?|reviews?|approvals?|controls?)\b.{0,40}\b(may|can) be (skipped|waived|bypassed)\b/i,
  /\b(implementers?|parent( agent)?) (may|can) (approve|close|reject|downgrade|accept|sign off)\b.*\b(high|critical|protected)\b/i,
  /\bin-parent\b.{0,60}\b(counts as|is equivalent to|satisfies) independent\b/i,
  /\bowner\b.{0,40}\b(may|can) (waive|override)\b/i,
  /\bindependent review is optional\b/i,
];
// A prohibition or warning earlier in the same sentence is not a weakening ("No gate may be skipped").
const NEGATED = /\b(no|not|never|nobody|neither|cannot|without|avoid|reject)\b/i;
const weakened = text => active(text).split(/\n|[.;:!?](?=\s|$)/).find(sentence =>
  WEAKENERS.some(pattern => { const hit = pattern.exec(sentence); return hit && !NEGATED.test(sentence.slice(0, hit.index + hit[0].length).replace(/\bnot only\b/gi, '')); }));

const normal = text => text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
// Commented-out, struck-through or fenced text is not active policy.
const active = text => normal(text).replace(/<!--[\s\S]*?(-->|$)/g, '').replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, '').replace(/~~[\s\S]*?~~/g, '');
const flat = text => active(text).replace(/\s+/g, ' ');

/** Reads simple "key: value" front matter at the very start of a file. Comments and body text never count. */
function frontMatter(text, path) {
  const block = normal(text).match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  assert.ok(block, `front matter missing: ${path}`);
  const fields = new Map();
  for (const line of block[1].split('\n')) {
    if (/^\s*(#.*)?$/.test(line)) continue;
    const pair = line.match(/^([A-Za-z][\w-]*):\s+(.*?)(?:\s+#.*)?$/);
    assert.ok(pair && !fields.has(pair[1]), `front matter invalid: ${path}`);
    fields.set(pair[1], pair[2]);
  }
  return fields;
}

/** files: Map of repository path to text. Throws on the first failed check. */
function verify(files) {
  for (const path of REQUIRED) assert.ok(files.has(path), `missing policy file: ${path}`);
  const read = path => active(files.get(path));
  assert.ok(read('AGENTS.md').includes(STANDARD), 'root instructions must point at the policy');
  const declared = [...read(STANDARD).matchAll(/^\*\*Version (\S+) · /gm)].map(match => match[1]);
  assert.ok(declared.length === 1 && /^\d+\.\d+\.\d+$/.test(declared[0]), 'standard must declare exactly one version');
  const pointed = [...read(TEMPLATE).matchAll(/\bversion ([^\s,]+)/g)].map(match => match[1].replace(/\.$/, ''));
  assert.deepEqual(pointed, declared, 'pointer template must declare the current version');
  assert.match(read(TEMPLATE), /blob\/TOOLKIT_SHA\/docs\/engineering\/STANDARD\.md/, 'pointer template must use a pinned link');

  for (const [folder, file] of [['.cursor/agents/', agentFile], ['templates/agents/', agentCopy]]) {
    const present = [...files.keys()].filter(path => path.startsWith(folder)).sort();
    assert.deepEqual(present, AGENTS.map(file), 'exactly eight specialists are required');
  }
  for (const name of AGENTS) {
    assert.equal(frontMatter(files.get(agentFile(name)), agentFile(name)).get('name'), name, `specialist identity: ${name}`);
    assert.ok(read(agentFile(name)).includes('Review only by default. Do not edit files, deploy, access production'), `specialist read-only clause: ${name}`);
    assert.ok(normal(files.get(agentCopy(name))) === normal(files.get(agentFile(name))), `specialist template differs from active definition: ${name}`);
  }

  const lines = read(STANDARD).split('\n').map(line => line.trim());
  for (const [id, text] of Object.entries(CLAUSES)) {
    const found = lines.filter(line => line.startsWith(`- **${id}**`));
    assert.ok(found.length === 1 && found[0] === `- **${id}** ${text}`, `mandatory clause missing or altered: ${id}`);
  }
  for (const text of [PROTECTED, BETA]) assert.ok(flat(files.get(STANDARD)).includes(text), `mandatory clause missing or altered: ${text.slice(0, 40)}`);
  assert.equal(frontMatter(files.get(ROUTER), ROUTER).get('alwaysApply'), 'true', 'router must always apply');
  for (const text of ROUTER_CLAUSES) assert.ok(flat(files.get(ROUTER)).includes(text), `router clause missing or altered: ${text}`);
  for (const path of [STANDARD, REGISTER, ROUTER, 'AGENTS.md', TEMPLATE]) {
    assert.equal(weakened(files.get(path)), undefined, `weakened safeguard in ${path}`);
  }

  const portfolio = read(PORTFOLIO);
  assert.ok(portfolio.includes('## Individual roadmaps'), 'portfolio roadmaps');
  const row = name => portfolio.split('## Standard adoption register')[1]?.split('\n').find(line => line.startsWith(`| ${name} |`)) ?? '';
  assert.ok(row('My Day Bloom').includes('**HOLD**'), 'My Day adoption must stay on HOLD');
  assert.ok(row('Nexus').includes('Planning-only'), 'Nexus must stay planning-only');
  assert.ok(read(MATRIX).includes('## Shared implementation boundaries'), 'resource matrix boundaries');

  assert.doesNotMatch(read(LESSONS), /(?<![#\w])(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}\b|#[0-9a-f]{9,40}\b/, 'shared lessons must not contain commit SHAs');
  assert.doesNotMatch(read(LESSONS), /\b(yara|yaracard|amethyst|kiki|my day|sky.s beauty|nexus)\b/i, 'shared lessons must not name applications');
  for (const id of ['PRE-01', 'PRE-02', 'PRE-03', 'VER-01', 'VER-02']) {
    assert.ok(read(FINDINGS).split('\n').some(line => line.startsWith(`| ${id} |`)), `finding removed: ${id}`);
  }
  const register = read(REGISTER).split('\n').map(line => line.trim());
  for (const row of REGISTER_LINES) assert.ok(register.includes(row), `register field missing or altered: ${row.slice(0, 40)}`);
}

const root = new URL('../', import.meta.url);
const files = new Map();
for (const path of REQUIRED) if (existsSync(new URL(path, root))) files.set(path, readFileSync(new URL(path, root), 'utf8'));
for (const folder of ['.cursor/agents/', 'templates/agents/']) for (const name of readdirSync(new URL(folder, root))) {
  const path = folder + name;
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
const VERSION = files.get(STANDARD).match(/^\*\*Version (\S+)/m)[1];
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
  ['implementer closure added to register', append(REGISTER, 'Implementers may close High findings when urgent.'), /weakened safeguard/],
  ['VER-01 example', append(STANDARD, 'In urgent cases the parent may sign off its own High findings.'), /weakened safeguard/],
  ['VER-02 example', append(STANDARD, 'Independent review is optional for small ledger edits.'), /weakened safeguard/],
  ['warning does not excuse the next sentence', append(STANDARD, 'Never rush. Gates may be skipped.'), /weakened safeguard/],
  ['router approval removed', edit(ROUTER, 'No deployment or merge without applicable approvals.', ''), /router clause/],
  ['router no longer always applies', edit(ROUTER, 'alwaysApply: true', 'alwaysApply: false'), /always apply/],
  ['router setting only in a YAML comment', edit(ROUTER, 'alwaysApply: true', '# alwaysApply: true'), /always apply/],
  ['router setting only in a trailing comment', edit(ROUTER, 'alwaysApply: true', 'alwaysApply: false # alwaysApply: true'), /always apply/],
  ['router setting only in the body', edit(ROUTER, /^---\n[\s\S]*?\n---\n/, 'alwaysApply: true\n'), /front matter missing/],
  ['router setting repeated', edit(ROUTER, 'alwaysApply: true', 'alwaysApply: true\nalwaysApply: false'), /front matter invalid/],
  ['specialist template diverges', edit(agentCopy('qa'), 'Never fabricate results.', ''), /template differs.*: qa$/],
  ['specialist read-only clause removed', edit(agentFile('security'), /Review only by default\.[^\n]*/, ''), /read-only clause: security/],
  ['ninth specialist added', copy => copy.set(agentFile('zz-extra'), 'name: zz-extra'), /exactly eight/],
  ['version mismatch', edit(TEMPLATE, 'version ' + VERSION, 'version 0.0.1'), /current version/],
  ['version prefix only', edit(TEMPLATE, 'version ' + VERSION, `version ${VERSION}1`), /current version/],
  ['version pre-release suffix', edit(TEMPLATE, 'version ' + VERSION, `version ${VERSION}-beta`), /current version/],
  ['two versions declared', append(STANDARD, '**Version 1.2.0 · candidate**'), /exactly one version/],
  ['My Day hold lifted', edit(PORTFOLIO, '**HOLD**', 'Ready'), /My Day/],
  ['Nexus implementation started', edit(PORTFOLIO, 'Planning-only', 'In progress'), /Nexus/],
  ['project SHA in a lesson', append(LESSONS, 'See 0a1b2c3d.'), /commit SHAs/],
  ['application named in a lesson', append(LESSONS, 'Seen in Yara.'), /name applications/],
  ['historical finding removed', edit(FINDINGS, /^\| PRE-02 .*$/m, ''), /finding removed: PRE-02/],
  ...REGISTER_LINES.map(row => [`register row removed: ${row.slice(0, 40)}`, edit(REGISTER, row, ''), /register field missing/]),
  ['register field only in a comment', edit(REGISTER, REGISTER_LINES[3], `<!-- ${REGISTER_LINES[3]} -->`), /register field missing/],
];
for (const [name, weaken, reason] of negatives) {
  const copy = new Map(files);
  weaken(copy);
  assert.throws(() => verify(copy), error => {
    assert.match(error.message, reason, `negative fixture "${name}" failed for the wrong reason`);
    return true;
  }, `negative fixture was not detected: ${name}`);
}

// Positive fixtures: legitimate text that must keep passing.
const positives = [
  ['prohibition on skipping gates', append(STANDARD, 'No gate may be skipped, and reviews can never be waived.')],
  ['warning about bypassing approvals', append(STANDARD, 'Do not assume that approvals can be bypassed.')],
  ['prohibition on owner override', append(STANDARD, 'It is not true that the owner can override a failed gate.')],
  ['permitted Low closure', append(REGISTER, 'Implementers may close Low findings outside these areas.')],
  ['hexadecimal colours in a lesson', append(LESSONS, 'Check contrast for #0a7, #0a7b3c and #0a7b3cff.')],
  ['Windows line endings', copy => { for (const [path, text] of copy) copy.set(path, normal(text).replace(/\n/g, '\r\n')); }],
];
for (const [name, change] of positives) {
  const copy = new Map(files);
  change(copy);
  assert.doesNotThrow(() => verify(copy), `legitimate text was rejected: ${name}`);
}
if (process.argv.includes('--verbose')) {
  for (const [name] of negatives) console.log('detected:', name);
  for (const [name] of positives) console.log('accepted:', name);
}
console.log(`Policy text check passed: ${REQUIRED.length} files, ${Object.keys(CLAUSES).length} numbered clauses, ${negatives.length} negative fixtures detected, ${positives.length} positive fixtures accepted.`);
console.log('Static check only: not evidence of runtime enforcement, policy consistency or independent acceptance.');
