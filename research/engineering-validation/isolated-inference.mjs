import {createInferenceRouter} from './router.mjs';

/**
 * Run in the service instance for one application and environment.
 * Verify identity and resolve grants in the server adapter before calling issue.
 */
export function createIsolatedInference({app, environment, routes, adapter, audit, timeoutMs}) {
  if (typeof environment !== 'string' || !environment ||
      typeof adapter !== 'function' || !Number.isSafeInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 60_000) {
    throw new Error('Invalid deployment policy');
  }
  const issued = new WeakMap();
  const configuredFeatures = new Set(Object.keys(routes));
  const route = createInferenceRouter({
    app, routes,
    audit: audit && (event => audit({...event, environment})),
    async send(policy, text) {
      const controller = new AbortController();
      let timer;
      const expired = new Promise((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error('Adapter deadline exceeded'));
          controller.abort();
        }, timeoutMs);
      });
      try {
        return await Promise.race([
          Promise.resolve().then(() => adapter(policy, text, controller.signal)),
          expired
        ]);
      } finally {
        clearTimeout(timer);
      }
    }
  });
  return Object.freeze({
    issue(features) {
      if (!Array.isArray(features) || !features.every(feature => typeof feature === 'string' && configuredFeatures.has(feature))) {
        throw new Error('Invalid feature grants');
      }
      const grant = Object.freeze({});
      issued.set(grant, new Set(features));
      return grant;
    },
    async infer(grant, feature, input) {
      if (!issued.get(grant)?.has(feature)) throw new Error('Feature access denied');
      return route({app}, feature, input);
    },
    revoke(grant) { issued.delete(grant); }
  });
}
