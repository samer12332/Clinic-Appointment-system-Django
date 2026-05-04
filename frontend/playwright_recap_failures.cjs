const { chromium } = require('playwright');
const path = require('path');

const base = 'http://localhost:5173';
const outDir = path.resolve(__dirname, '..', 'screenshots');

async function login(page, username) {
  await page.goto(`${base}/login`, { waitUntil: 'domcontentloaded' });
  await page.fill('#username', username);
  await page.fill('#password', 'password123');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(2500);
}

(async () => {
  const browser = await chromium.launch({ headless: true });

  // public param-based pages
  {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    await page.goto(`${base}/verify-email?uid=dummy&token=dummy`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(outDir, 'public_verify-email.png'), fullPage: true });

    await page.goto(`${base}/reset-password?uid=dummy&token=dummy`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(outDir, 'public_reset-password.png'), fullPage: true });
    await page.close();
  }

  // admin
  {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    await login(page, 'admin_lesterangela');
    await page.goto(`${base}/admin/users/76`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(outDir, 'admin_admin_users_1.png'), fullPage: true });

    await page.goto(`${base}/settings/profile`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(outDir, 'admin_settings_profile.png'), fullPage: true });
    await page.close();
  }

  // doctor with consultation-backed appointment
  {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    await login(page, 'doctor_bryanhahn');
    await page.goto(`${base}/doctor/appointments/247`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(outDir, 'doctor_doctor_appointments_1.png'), fullPage: true });

    await page.goto(`${base}/doctor/appointments/247/consultation`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(outDir, 'doctor_doctor_appointments_1_consultation.png'), fullPage: true });
    await page.close();
  }

  // patient with consultation-backed appointment
  {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    await login(page, 'testseed_patient_4');
    await page.goto(`${base}/appointments/179`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(outDir, 'patient_appointments_1.png'), fullPage: true });

    await page.goto(`${base}/patient/appointments/179`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(outDir, 'patient_patient_appointments_1.png'), fullPage: true });

    await page.goto(`${base}/patient/consultations/1/summary`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(outDir, 'patient_patient_consultations_1_summary.png'), fullPage: true });
    await page.close();
  }

  // receptionist
  {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    await login(page, 'receptionist_nicolehall');
    await page.goto(`${base}/receptionist/appointments/212`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(outDir, 'receptionist_receptionist_appointments_1.png'), fullPage: true });
    await page.close();
  }

  await browser.close();
  console.log('recaptured targeted files');
})();
