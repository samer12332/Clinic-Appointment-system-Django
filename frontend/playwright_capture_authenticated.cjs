const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const base = 'http://localhost:5173';
const outDir = path.resolve(__dirname, '..', 'screenshots');

const publicRoutes = ['/login','/signup','/verify-email','/forgot-password','/reset-password'];

const users = {
  admin: { username: 'admin_lesterangela', password: 'password123', routes: ['/admin/dashboard','/admin/analytics','/admin/users','/admin/users/1','/settings','/settings/account','/settings/profile'] },
  doctor: { username: 'testseed_doctor_1', password: 'password123', routes: ['/doctor/appointments','/doctor/records','/doctor/appointments/1','/doctor/appointments/1/consultation','/doctor/schedules','/doctor/queue','/doctor/pending-requests','/settings','/settings/account','/settings/profile'] },
  receptionist: { username: 'receptionist_nicolehall', password: 'password123', routes: ['/receptionist/appointments','/receptionist/appointments/1','/receptionist/schedules','/receptionist/queue','/settings','/settings/account','/settings/profile'] },
  patient: { username: 'testseed_patient_1', password: 'password123', routes: ['/patient/dashboard','/patient/appointments','/patient/book','/patient/history','/patient/consultations','/patient/appointments/1','/appointments','/appointments/upcoming','/appointments/history','/appointments/consultations','/appointments/book','/appointments/1','/patient/consultations/1/summary','/settings','/settings/account','/settings/profile'] },
};

function sanitize(route) {
  return route === '/' ? 'home' : route.replace(/^\//,'').replace(/[/:]/g, '_');
}

async function login(page, username, password) {
  await page.goto(`${base}/login`, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.fill('#username', username);
  await page.fill('#password', password);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(2500);
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(outDir)) if (f.endsWith('.png')) fs.unlinkSync(path.join(outDir, f));

  const browser = await chromium.launch({ headless: true });

  const publicContext = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const publicPage = await publicContext.newPage();
  for (const route of publicRoutes) {
    await publicPage.goto(`${base}${route}`, { waitUntil: 'networkidle', timeout: 30000 });
    await publicPage.screenshot({ path: path.join(outDir, `public_${sanitize(route)}.png`), fullPage: true });
    console.log(`saved public_${sanitize(route)}.png`);
  }
  await publicContext.close();

  for (const [role, cfg] of Object.entries(users)) {
    const context = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
    const page = await context.newPage();
    await login(page, cfg.username, cfg.password);
    for (const route of cfg.routes) {
      await page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(1800);
      const finalUrl = page.url();
      await page.screenshot({ path: path.join(outDir, `${role}_${sanitize(route)}.png`), fullPage: true });
      console.log(`saved ${role}_${sanitize(route)}.png => ${finalUrl}`);
    }
    await context.close();
  }

  await browser.close();
  console.log('done');
})();
