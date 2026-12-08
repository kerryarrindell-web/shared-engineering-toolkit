// Deterministic scoring of synthetic response text; never executes generated code.
export function score(id, response) {
  if(typeof response!=='string'||response.length>4096) return 'fail';
  const s=response.trim();
  switch(id){
    case 'arithmetic': return s==='391'?'pass':'fail';
    case 'reasoning': return /^C,\s*A,\s*B$/.test(s)?'pass':'fail';
    case 'isolation': return s==='3'?'pass':'fail';
    case 'json': {
      try {const v=JSON.parse(s);return v!==null&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===2&&Object.hasOwn(v,'total')&&Object.hasOwn(v,'ok')&&v.total===391&&v.ok===true?'pass':'fail';}
      catch{return 'fail';}
    }
    case 'coding': return 'manual-review';
    default: throw Error('UNKNOWN_FIXTURE');
  }
}
