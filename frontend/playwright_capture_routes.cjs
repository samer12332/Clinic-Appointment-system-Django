const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const base = 'http://127.0.0.1:5173';
const routes = [
  '/login','/signup','/verify-email','/forgot-password','/reset-password',
  '/doctor/appointments','/doctor/records','/doctor/appointments/1','/doctor/appointments/1/consultation','/doctor/schedules','/doctor/queue','/doctor/pending-requests',
  '/receptionist/appointments','/receptionist/appointments/1','/receptionist/schedules','/receptionist/queue',
  '/patient/dashboard','/patient/appointments','/patient/book','/patient/history','/patient/consultations','/patient/appointments/1',
  '/appointments','/appointments/upcoming','/appointments/history','/appointments/consultations','/appointments/book','/appointments/1',
  '/patient/consultations/1/summary',
  '/admin/dashboard','/admin/analytics','/admin/users','/admin/users/1',
  '/settings','/settings/account','/settings/profile','/'
];

(async () => {
  const outputDir = path.resolve(__dirname, '..', 'screenshots');
  fs.mkdirSync(outputDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const page = await context.newPage();

  for (const route of routes) {
    const name = route === '/' ? 'home' : route.replace(/^\//, '').replace(/[/:]/g, '_');
    const outPath = path.join(outputDir, `${name}.png`);
    await page.goto(`${base}${route}`, { waitUntil: 'networkidle', timeout: 30000 });
    await page.screenshot({ path: outPath, fullPage: true });
    console.log(`saved ${name}.png`);
  }

  await browser.close();
})();
