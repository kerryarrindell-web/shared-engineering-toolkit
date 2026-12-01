import {performance} from 'node:perf_hooks';
import {getLlama, LlamaChatSession, LlamaLogLevel} from 'node-llama-cpp';

const started = performance.now();
const llama = await getLlama({gpu: false, build: 'never', logLevel: LlamaLogLevel.error});
const model = await llama.loadModel({modelPath: process.argv[2]});
const context = await model.createContext({contextSize: 1024, threads: 4});
const session = new LlamaChatSession({contextSequence: context.getSequence(), systemPrompt:
  'Classify each fictional business message. Reply with exactly one label: BOOKING, HOURS, or OTHER.'});
const constrained = process.argv.includes('--constrained');
const grammar = constrained ? await llama.createGrammar({grammar: 'root ::= "BOOKING" | "HOURS" | "OTHER"'}) : undefined;
const loadMs = performance.now() - started;
const fixtures = [
  ['Could I move my Friday haircut to Saturday?', 'BOOKING'],
  ['When do you close on Sunday?', 'HOURS'],
  ['Do you sell shampoo?', 'OTHER'],
  ['Please cancel my manicure at four.', 'BOOKING'],
  ['Are you open on the bank holiday?', 'HOURS'],
  ['What colours do you stock?', 'OTHER'],
  ['Can I book braids on Monday?', 'BOOKING'],
  ['What time do you open tomorrow?', 'HOURS'],
  ['Do you accept debit cards?', 'OTHER'],
  ['I need an appointment next week.', 'BOOKING'],
  ['How late is the shop open?', 'HOURS'],
  ['Is there parking outside?', 'OTHER']
];
const samples = [];
for (const [prompt, expected] of fixtures) {
  session.resetChatHistory();
  const start = performance.now();
  let first;
  const message = constrained
    ? 'Appointments and rescheduling are BOOKING. Opening or closing times are HOURS. Everything else is OTHER. Message: ' + prompt
    : prompt;
  const response = await session.prompt(message, {grammar, temperature: 0, maxTokens: 8, onTextChunk() {
    first ??= performance.now() - start;
  }});
  samples.push({ok: response.trim() === expected, ms: Math.round(performance.now() - start), firstMs: Math.round(first ?? 0)});
}
const quantile = (name, fraction) => samples.map(row => row[name]).sort((a, b) => a - b)[Math.ceil(samples.length * fraction) - 1];
console.log(JSON.stringify({
  loadMs: Math.round(loadMs), count: samples.length, accepted: samples.filter(row => row.ok).length,
  latencyMsP50: quantile('ms', .5), latencyMsP95: quantile('ms', .95),
  firstTextMsP50: quantile('firstMs', .5), peakRssMiB: Math.round(process.resourceUsage().maxRSS / 1024),
  samples
}));
await context.dispose();
await model.dispose();
await llama.dispose();
