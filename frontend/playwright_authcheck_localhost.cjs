const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
(async()=>{
 const outDir=path.resolve(__dirname,'..','screenshots'); fs.mkdirSync(outDir,{recursive:true});
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1600,height:1000}});
 await page.goto('http://localhost:5173/login');
 await page.fill('#username','admin_lesterangela');
 await page.fill('#password','password123');
 await page.click('button[type="submit"]');
 await page.waitForTimeout(2500);
 const routes=['/admin/dashboard','/admin/analytics','/admin/users'];
 for (const r of routes){
   await page.goto('http://localhost:5173'+r,{waitUntil:'domcontentloaded'});
   await page.waitForTimeout(1200);
   const f='authcheck_localhost_'+r.replace(/^\//,'').replace(/[/:]/g,'_')+'.png';
   await page.screenshot({path:path.join(outDir,f), fullPage:true});
   console.log(r,'=>',page.url(),'saved',f);
 }
 await browser.close();
})();
