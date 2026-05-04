const { chromium } = require('playwright');
(async () => {
  for (const host of ['http://127.0.0.1:5173','http://localhost:5173']) {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto(host + '/login', { waitUntil:'domcontentloaded' });
    await page.fill('#username','testseed_patient_1');
    await page.fill('#password','password123');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2500);
    const url = page.url();
    const err = await page.locator('.text-red-500').first().textContent().catch(()=>null);
    console.log(host, '=>', url, '| err=', err);
    await browser.close();
  }
})();
