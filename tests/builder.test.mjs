import test from 'node:test';import assert from 'node:assert/strict';import {buildUrl,bulkBuild,csv} from '../builder.mjs';
const p={source:'linkedin',medium:'social',campaign:'product launch'};
test('preserves unrelated query and fragment',()=>{let u=new URL(buildUrl('https://example.com/?a=1&utm_source=old#x',p));assert.equal(u.searchParams.get('a'),'1');assert.equal(u.searchParams.get('utm_source'),'linkedin');assert.equal(u.searchParams.get('utm_campaign'),'product launch');assert.equal(u.hash,'#x')});
test('removes stale optional UTM',()=>assert.equal(new URL(buildUrl('https://example.com/?utm_term=old',p)).searchParams.has('utm_term'),false));
test('rejects unsafe protocols and credentials',()=>{for(const u of ['javascript:alert(1)','https://u:p@example.com','not a url'])assert.throws(()=>buildUrl(u,p))});
test('requires key fields',()=>assert.throws(()=>buildUrl('https://example.com',{...p,source:''})));
test('bulk domains and invalid entries',()=>{const r=bulkBuild('https://example.com','ONE.com\nbad/path\ntwo.org',p);assert.equal(r.length,3);assert.equal(new URL(r[0].url).searchParams.get('utm_source'),'one.com');assert.ok(r[1].error);assert.ok(r[2].url)});
test('csv escaping and formula protection',()=>assert.match(csv([{domain:'=a',url:'https://x.com/?q="a"'}]),/"'=a","https:\/\/x.com\/\?q=""a"""/));
