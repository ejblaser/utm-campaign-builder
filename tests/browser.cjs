const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
(async()=>{
 const server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{stdio:'ignore'});
 let browser;
 try {
  for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:8765/')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
  browser=await chromium.launch();
  const context=await browser.newContext({acceptDownloads:true,permissions:['clipboard-read','clipboard-write']});
  const page=await context.newPage();const errors=[];const external=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:8765/')&&!r.url().startsWith('blob:'))external.push(r.url())});
  await page.goto('http://127.0.0.1:8765/');
  await page.locator('#url').fill('https://example.com/?a=1#top');await page.locator('#source').fill('linkedin');await page.locator('#medium').fill('social');await page.locator('#campaign').fill('launch');
  await page.locator('button[type=submit]').click();assert.match(await page.locator('#results').innerText(),/utm_source=linkedin/);
  await page.locator('#copy').click();await page.waitForFunction(()=>document.querySelector('#status').textContent==='Links copied.');assert.match(await page.evaluate(()=>navigator.clipboard.readText()),/utm_campaign=launch/);
  await page.locator('#campaign').fill('changed');assert.ok(await page.locator('#copy').isDisabled());assert.equal(await page.locator('.result').count(),0);
  await page.locator('#footer').click();await page.locator('#domains').fill('example.com\nexample.org\nbad/path');await page.locator('button[type=submit]').click();
  assert.equal(await page.locator('.result').count(),3);assert.equal(await page.locator('.error').count(),1);assert.match(await page.locator('#results').innerText(),/utm_campaign=client_footer/);assert.match(await page.locator('#results').innerText(),/^https:\/\/www\.blaserconsulting\.com\/websites-apps\/\?utm_source=example\.com/m);
  const pending=page.waitForEvent('download');await page.locator('#export').click();const download=await pending;assert.equal(download.suggestedFilename(),'utm-campaign-links.csv');const contents=require('node:fs').readFileSync(await download.path(),'utf8');assert.match(contents,/utm_source=example.com/);
  await page.locator('button[type=reset]').click();assert.equal(await page.locator('.result').count(),0);assert.ok(await page.locator('#copy').isDisabled());
  for(const width of [320,360,768,1280]){await page.setViewportSize({width,height:800});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log('PASS: generation, clipboard, stale results, bulk preset, CSV, reset, responsive widths, no script errors or external requests');
 }finally{if(browser)await browser.close();server.kill()}
})().catch(e=>{console.error(e);process.exitCode=1});
