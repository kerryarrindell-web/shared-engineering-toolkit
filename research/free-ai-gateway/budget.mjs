// Offline research only. A pre-provisioned directory of immutable reservation slots.
// No automatic reset: new benchmark campaigns require explicit provisioning.
import {mkdirSync, readdirSync, lstatSync} from 'node:fs';
import {join} from 'node:path';
export function reserve(root, limit=5) {
  if (!Number.isSafeInteger(limit)||limit<1||limit>100) throw Error('INVALID_LIMIT');
  if (!lstatSync(root).isDirectory()) throw Error('INVALID_ROOT');
  const entries=readdirSync(root);
  if(entries.some(n=>!/^slot-(0|[1-9][0-9]*)$/.test(n)||Number(n.slice(5))>=limit||!lstatSync(join(root,n)).isDirectory())) throw Error('INVALID_LEDGER');
  for(let i=0;i<limit;i++){
    try { mkdirSync(join(root,'slot-'+i),{mode:0o700}); return i; }
    catch(e){if(e.code!=='EEXIST')throw Error('LEDGER_UNAVAILABLE');}
  }
  throw Error('BUDGET_EXHAUSTED');
}
