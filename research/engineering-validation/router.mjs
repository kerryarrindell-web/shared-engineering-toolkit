// Instantiate once per app/environment with trusted deployment configuration.
// No shared cache, storage, provider credentials or conversation state.
export function createInferenceRouter({app, routes, send, audit = () => {}}) {
  if (typeof app !== 'string' || !app || typeof send !== 'function') throw new Error('Invalid deployment');
  const policies = new Map(Object.entries(routes).map(([key, value]) => {
    const {provider, model, maxInputBytes, maxOutputTokens, maxOutputBytes} = value;
    if (!['mock', 'local', 'hosted'].includes(provider) ||
        typeof model !== 'string' || !model ||
        !Number.isSafeInteger(maxInputBytes) || maxInputBytes < 1 ||
        !Number.isSafeInteger(maxOutputTokens) || maxOutputTokens < 1 ||
        !Number.isSafeInteger(maxOutputBytes) || maxOutputBytes < 1) {
      throw new Error('Invalid route');
    }
    return [key, Object.freeze({provider, model, maxInputBytes, maxOutputTokens, maxOutputBytes})];
  }));

  // Principal and classification must come from trusted application middleware.
  return async function infer(principal, feature, input) {
    if (principal?.app !== app) throw new Error('App access denied');
    const route = policies.get(feature);
    if (!route) throw new Error('Unknown feature');
    if (!['synthetic', 'public', 'private'].includes(input?.classification)) {
      throw new Error('Classification required');
    }
    if (route.provider === 'hosted' && input.classification !== 'synthetic' && input.classification !== 'public') {
      throw new Error('Hosted processing denied');
    }
    if (typeof input.text !== 'string' || Buffer.byteLength(input.text, 'utf8') > route.maxInputBytes) {
      throw new Error('Input limit exceeded');
    }
    try {
      const result = await send(route, input.text);
      if (typeof result?.text !== 'string' || !Number.isSafeInteger(result.outputTokens) ||
          result.outputTokens < 0 || result.outputTokens > route.maxOutputTokens ||
          Buffer.byteLength(result.text, 'utf8') > route.maxOutputBytes) {
        throw new Error('Invalid provider response');
      }
      audit({app, feature, provider: route.provider, outcome: 'success', outputTokens: result.outputTokens});
      return result.text;
    } catch {
      audit({app, feature, provider: route.provider, outcome: 'failed'});
      throw new Error('Inference failed');
    }
  };
}
