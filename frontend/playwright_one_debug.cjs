const { chromium } = require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage();
 await page.goto('http://127.0.0.1:5173/login',{timeout:20000});
 await page.fill('#username','admin_lesterangela');
 await page.fill('#password','password123');
 await page.click('button[type="submit"]');
 await page.waitForTimeout(2500);
 const err=await page.locator('.text-red-500').first().textContent().catch(()=>null);
 console.log(page.url());
 console.log(err);
 await browser.close();
})();
