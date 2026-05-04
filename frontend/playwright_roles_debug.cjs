const { chromium } = require('playwright');
const users=[
['admin','admin_lesterangela'],
['doctor','testseed_doctor_1'],
['receptionist','receptionist_nicolehall'],
['patient','testseed_patient_1']
];
(async()=>{
 const browser=await chromium.launch({headless:true});
 for (const [role,u] of users){
  const page=await browser.newPage();
  await page.goto('http://127.0.0.1:5173/login');
  await page.fill('#username',u);
  await page.fill('#password','password123');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(2500);
  const err=await page.locator('.text-red-500').first().textContent().catch(()=>null);
  console.log(role,u,'=>',page.url(),'| err=',err);
  await page.close();
 }
 await browser.close();
})();
