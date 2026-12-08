export const fields=['source','medium','campaign','term','content','id'];
export function buildUrl(raw,params){
  if(typeof raw !== 'string' || raw.length > 4096) throw new Error('Destination URL must be at most 4096 characters.');
  let u;
  try { u=new URL(raw.trim()); } catch { throw new Error('Enter a complete destination URL, including https://.'); }
  if(!['http:','https:'].includes(u.protocol)||u.username||u.password) throw new Error('Use an HTTP or HTTPS URL without credentials.');
  for(const key of ['source','medium','campaign']) if(!String(params[key]??'').trim()) throw new Error('Source, medium and campaign are required.');
  for(const key of fields){const v=String(params[key]??'').trim();if(v.length>512)throw new Error('Campaign fields must be at most 512 characters.');if(v)u.searchParams.set('utm_'+key,v);else u.searchParams.delete('utm_'+key);}
  return u.href;
}
export function bulkBuild(target,domains,params){
  const lines=domains.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  if(lines.length>500) throw new Error('Enter at most 500 domains per batch.');
  return lines.map(domain=>{
    if(domain.length>253||domain.split('.').some(label=>label.length>63)||!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}$/i.test(domain))return {domain,error:'Enter a domain without a path or protocol.'};
    try{return {domain,url:buildUrl(target,{...params,source:domain.toLowerCase()})}}catch(e){return {domain,error:e.message}}
  });
}
export function csv(rows){
  const cell=v=>'"'+String(v??'').replace(/^[\s]*[=+\-@]/,"'$&").replaceAll('"','""')+'"';
  return ['domain,url,error',...rows.map(r=>[r.domain,r.url,r.error].map(cell).join(','))].join('\r\n');
}
