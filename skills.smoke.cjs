const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('http://localhost:3000');

    await page.locator('nav [data-page="foundation"]').click();
    await page.locator('#grammar-quiz input[type="radio"]').first().waitFor();
    for (let i = 0; i < 3; i++) await page.locator(`#grammar-quiz .mcq-group:nth-child(${i + 1}) input[type="radio"]`).first().check();
    await page.locator('#grammar-quiz button[type="submit"]').click();
    await page.locator('#mcq-summary').innerText();

    await page.locator('nav [data-page="listening"]').click();
    for (let i = 0; i < 4; i++) await page.locator(`#listening-form .mcq-group:nth-child(${i + 1}) input[type="radio"]`).first().check();
    await page.locator('#listening-form button[type="submit"]').click();
    await page.locator('#listening-summary').innerText();

    await page.locator('nav [data-page="reading"]').click();
    for (let i = 0; i < 6; i++) await page.locator(`#reading-quiz .mcq-group:nth-child(${i + 1}) input[type="radio"]`).first().check();
    await page.locator('#reading-quiz button[type="submit"]').click();

    await page.locator('nav [data-page="speaking"]').click();
    await page.locator('#speaking-start').click();
    await page.locator('#draft').fill('I is happy.');
    await page.locator('#send').click();
    if (!(await page.locator('.correction').innerText()).includes('I am happy.')) throw Error('Correction regression');
    await page.locator('#finish').click();

    if ((await page.locator('.skill-grid .card').count()) !== 4) throw Error('Skill progress missing');
    if (errors.length) throw Error(errors.join('\n'));
    console.log('PASS: foundation, listening, reading, speaking correction, progress; no page errors.');
  } finally {
    await browser.close();
  }
})().catch(e => {
  console.error(e);
  process.exitCode = 1;
});
