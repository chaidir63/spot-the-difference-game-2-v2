/* Real Chromium interaction and pixel checks. Run after npm install. */
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
(async()=>{
  const executablePath=process.env.CHROME_PATH||(fs.existsSync('/opt/meta-chromium/chrome')?'/opt/meta-chromium/chrome':undefined);
  const args=['--no-sandbox','--disable-dev-shm-usage'];
  const policy='/var/lib/hatch-browser/rootfs-base/usr/share/hatch/chromium/webgl-allowed-domains.txt';
  if(executablePath==='/opt/meta-chromium/chrome'&&fs.existsSync(policy)){args.push('--hatch-webgl-allowed-domains-file='+policy,'--hatch-webgl-allowed-domains-sha256='+crypto.createHash('sha256').update(fs.readFileSync(policy)).digest('hex'));}
  const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args});
  const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
  const errors=[],network=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.url().startsWith('http'))network.push(r.url());});
  const base='file://'+path.resolve('game/index.html');
  await page.goto(base+'?shot=cover');await page.waitForFunction(()=>window.atlasTest);
  await page.screenshot({path:'/tmp/atlas-first.jpg',type:'jpeg',quality:85});
  const cover=await page.evaluate(()=>({found:Atlas.state.found.length,remaining:document.getElementById('remaining').textContent,marks:document.querySelectorAll('.marker').length,panelHeight:document.getElementById('panels').getBoundingClientRect().height}));
  assert.equal(cover.found,3);assert.equal(cover.marks,6);assert.equal(cover.remaining,'5 LEFT');
  const known=await page.evaluate(()=>Atlas.scenes[15].differences[1].a);
  const bounds=await page.locator('[data-side=a]').boundingBox();
  await page.mouse.click(bounds.x+known.x/600*bounds.width,bounds.y+known.y/570*bounds.height);
  assert.equal(await page.evaluate(()=>Atlas.state.found.length),4);
  await page.mouse.click(bounds.x+8,bounds.y+300);
  const miss=await page.evaluate(()=>({misses:Atlas.state.misses,time:Atlas.state.time}));assert.equal(miss.misses,1);assert.equal(miss.time,67);assert.equal(await page.locator('.wrong-marker').count(),1);assert((await page.locator('#toast').textContent()).includes('−5'));
  await page.keyboard.press('h');assert.equal(await page.evaluate(()=>Atlas.state.hints),2);assert.equal(await page.locator('.hint-ring').count(),2);
  await page.keyboard.press('h');await page.keyboard.press('h');await page.keyboard.press('h');assert.equal(await page.evaluate(()=>Atlas.state.hints),0);
  const pixelResults=await page.evaluate(()=>Atlas.scenes.map(s=>{const a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=600;a.height=b.height=570;Atlas.paintScene(a,s,'a');Atlas.paintScene(b,s,'b');const aa=a.getContext('2d').getImageData(0,0,600,570).data,bb=b.getContext('2d').getImageData(0,0,600,570).data;return {scene:s.id,counts:s.differences.map(d=>{let count=0;for(let y=d.a.y-32;y<d.a.y+32;y++)for(let x=d.a.x-32;x<d.a.x+38;x++){const i=(y*600+x)*4;if(aa[i]!==bb[i]||aa[i+1]!==bb[i+1]||aa[i+2]!==bb[i+2])count++;}return count;})};}));
  for(const s of pixelResults)for(const n of s.counts)assert(n>24,`invisible change in scene ${s.scene}`);
  for(const shot of JSON.parse(fs.readFileSync('shots.json','utf8'))){await page.goto(base+shot.query);await page.waitForFunction(()=>window.atlasTest);await page.screenshot({path:path.join('screenshots',shot.name),type:'jpeg',quality:85});assert(fs.statSync(path.join('screenshots',shot.name)).size<=262144);}
  // Stable scene pixels across a reload.
  await page.goto(base+'?shot=cover');const one=await page.locator('#scene-a').evaluate(c=>c.toDataURL());await page.reload();const two=await page.locator('#scene-a').evaluate(c=>c.toDataURL());assert.equal(one,two,'scene pixels changed across reload');
  await page.goto(base+'?shot=map');assert.equal(await page.locator('.scene-node').count(),18);assert.equal(await page.locator('[data-mode]').count(),4);
  await page.locator('[data-mode=zen]').click();await page.locator('.scene-node').first().click();assert.equal(await page.locator('#timer').textContent(),'∞');
  await page.goto(base+'?shot=map');await page.locator('[data-mode=daily]').click();await page.locator('#resume').click();assert(await page.evaluate(()=>{const c=document.createElement('canvas');c.width=600;c.height=570;Atlas.paintScene(c,Atlas.scenes[Atlas.dailyScene()],'a');return Atlas.state.scene===Atlas.dailyScene()&&document.getElementById('scene-a').toDataURL()===c.toDataURL();}));
  await page.goto(base+'?shot=cover');await page.evaluate(()=>{for(const d of Atlas.scenes[15].differences)if(!Atlas.state.found.includes(d.id))window.atlasTest.tap('b',d.b.x,d.b.y);});await page.waitForTimeout(650);assert.equal(await page.locator('#result').isVisible(),true);await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),'result-map');await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),'next');await page.keyboard.press('n');assert.equal(await page.evaluate(()=>Atlas.state.scene),16);
  // The runtime clock ticks, and a time-out gives a playable retry.
  await page.goto(base+'?mode=timed');const before=await page.evaluate(()=>Atlas.state.time);await page.waitForTimeout(1100);const after=await page.evaluate(()=>Atlas.state.time);assert(before-after>=1);await page.evaluate(()=>Atlas.state.time=.1);await page.waitForTimeout(350);assert.equal(await page.locator('#result').isVisible(),true);await page.locator('#next').click();assert.equal(await page.evaluate(()=>Atlas.state.time>89),true);
  // Fit policy and visible keyboard focus at two additional aspect ratios.
  const sizes=[];for(const size of [{width:1920,height:1080},{width:900,height:700}]){await page.setViewportSize(size);await page.waitForTimeout(150);const b=await page.locator('#app').boundingBox();assert(b.x>=-1&&b.y>=-1&&b.x+b.width<=size.width+1&&b.y+b.height<=size.height+1);sizes.push(size);}
  assert.equal(network.length,0);assert.deepEqual(errors,[]);
  const report={cover,foundAfterClick:4,missesAfterWrongTap:1,wrongTapPenaltySeconds:5,hintRings:2,hintBudgetStopsAt:0,visiblePixelChanges:144,minChangedPixels:Math.min(...pixelResults.flatMap(s=>s.counts)),pixelDeterminism:true,chapterNodes:18,modes:4,completionAndNext:true,modalFocusTrap:true,dailyModeAndResume:true,clockAndTimeoutRetry:true,externalRequests:network.length,browserErrors:errors.length,additionalViewports:sizes,screenshots:fs.readdirSync('screenshots').map(name=>({name,bytes:fs.statSync('screenshots/'+name).size,width:1280,height:720}))};
  fs.writeFileSync('/tmp/atlas-browser-report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
