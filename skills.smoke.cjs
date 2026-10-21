const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:3000');
 await page.locator('nav [data-page="listening"]').click();
 for(const [i,a] of ['Thursday','6:30','14'].entries())await page.locator(`#answer-${i}`).fill(a);
 await page.locator('#answers button').click();
 if(!await page.locator('#results').innerText().then(s=>s.includes('3/3')))throw Error('Listening result');
 await page.locator('nav [data-page="reading"]').click();
 for(const [i,a] of ['yes','no','no'].entries())await page.locator(`#answer-${i}`).fill(a);
 await page.locator('#answers button').click();
 await page.locator('nav [data-page="writing"]').click();await page.locator('#essay').fill('I prefer studying with friends because we can share ideas.');await page.locator('#save-essay').click();
 await page.reload();await page.locator('nav [data-page="writing"]').click();if(!await page.locator('#essay').inputValue())throw Error('Draft not persisted');
 await page.locator('nav [data-page="speaking"]').click();await page.locator('#speaking-start').click();await page.locator('#draft').fill('I is happy.');await page.locator('#send').click();if(!await page.locator('.correction').innerText().then(s=>s.includes('I am happy.')))throw Error('Correction regression');await page.locator('#finish').click();
 if(await page.locator('.skill-grid .card').count()!==4)throw Error('Skill progress missing');
 if(errors.length)throw Error(errors.join('\n'));console.log('PASS: four skills, scores, persistence, speaking correction, progress; no page errors.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
