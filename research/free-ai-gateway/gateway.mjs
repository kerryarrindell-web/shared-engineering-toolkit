// Offline research prototype. No network, credentials, or arbitrary prompts.
export function createGateway({enabled=false, routes=[], maxRequests=3, maxOutput=512, timeoutMs=100}={}) {
  if (typeof enabled !== 'boolean') throw Error('INVALID_ENABLED');
  if (!Number.isSafeInteger(maxRequests)||maxRequests<1||maxRequests>100 ||
      !Number.isSafeInteger(maxOutput)||maxOutput<1||maxOutput>4096 ||
      !Number.isSafeInteger(timeoutMs)||timeoutMs<1||timeoutMs>5000) throw Error('INVALID_LIMIT');
  const allowed = new Set(['groq-mock','openrouter-mock']);
  const fixtures = new Map([['sum','Return the sum of 2 and 3'],['test','Describe a test for an empty array']]);
  const scripts = new Map();
  for (const r of routes) {
    if (!allowed.has(r.id)||scripts.has(r.id)) throw Error('INVALID_ROUTE');
    if (r.price !== 0 || r.freeOnly !== true) throw Error('UNVERIFIED_FREE_ROUTE');
    if (!['ok','quota','timeout','error','oversize'].includes(r.outcome)) throw Error('INVALID_OUTCOME');
    scripts.set(r.id,r.outcome);
  }
  let used=0,busy=false,stopped=false;
  return Object.freeze({
    status:()=>({used,busy,stopped:stopped || used>=maxRequests,enabled}),
    async run(fixture) {
      if (!enabled) throw Error('DISABLED');
      if (!fixtures.has(fixture)) throw Error('INVALID_FIXTURE');
      if (stopped || used>=maxRequests) throw Error('STOPPED');
      if (busy) throw Error('BUSY');
      if (!scripts.size) throw Error('NO_ROUTE');
      busy=true;
      try {
        for (const [id,outcome] of scripts) {
          if (used>=maxRequests) { stopped=true; throw Error('STOPPED'); }
          used++;
          if (outcome==='quota') { scripts.delete(id); continue; }
          if (outcome==='timeout') {
            await new Promise(resolve=>setTimeout(resolve,timeoutMs));
            stopped=true; throw Error('TIMEOUT');
          }
          if (outcome==='error') { stopped=true; throw Error('PROVIDER_ERROR'); }
          const output=outcome==='oversize'?'x'.repeat(maxOutput+1):fixture==='sum'?'5':'Assert the empty array case.';
          if (output.length>maxOutput) { stopped=true; throw Error('OUTPUT_LIMIT'); }
          return {route:id,output,simulated:true};
        }
        stopped=true; throw Error('QUOTA_EXHAUSTED');
      } finally {busy=false;}
    }
  });
}
