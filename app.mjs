import {buildUrl,bulkBuild,csv,fields} from './builder.mjs';
const $=id=>document.getElementById(id);
let rows=[];
let revision=0;
function clearResults(message){ revision++; rows=[]; render(); $('status').textContent=message; }
function render(){ $('results').replaceChildren(); for(const row of rows){const div=document.createElement('div');div.className='result';const title=document.createElement('strong');title.textContent=row.domain||'Campaign URL';const value=document.createElement('code');value.textContent=row.url||row.error; if(row.error)value.className='error';div.append(title,value);$('results').append(div)} const n=rows.filter(r=>r.url).length;$('count').textContent=n?'('+n+')':'';$('copy').disabled=!n;$('export').disabled=!rows.length; }
$('form').addEventListener('submit',e=>{e.preventDefault();revision++;const params=Object.fromEntries(fields.map(k=>[k,$(k).value]));try{rows=$('domains').value.trim()?bulkBuild($('url').value,$('domains').value,params):[{url:buildUrl($('url').value,params)}];$('status').textContent=rows.filter(r=>r.url).length+' links generated.'}catch(err){rows=[];$('status').textContent=err.message}render()});
$('form').addEventListener('reset',()=>clearResults('Enter campaign details to begin.'));
$('form').addEventListener('input',()=>clearResults('Settings changed. Generate links to refresh results.'));
$('footer').addEventListener('click',()=>{clearResults('Footer preset loaded. Enter your source domains.');$('url').value='https://www.blaserconsulting.com/websites-apps/';$('medium').value='referral';$('campaign').value='client_footer';$('content').value='website_credit';$('source').value='';$('term').value='';$('id').value='';$('domains').focus()});
$('copy').addEventListener('click',async()=>{const current=revision;try{await navigator.clipboard.writeText(rows.filter(r=>r.url).map(r=>r.url).join('\n'));if(current===revision)$('status').textContent='Links copied.'}catch{if(current===revision)$('status').textContent='Copy unavailable. Select the displayed URLs manually or export CSV.'}});
$('export').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([csv(rows)],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='utm-campaign-links.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
