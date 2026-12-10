const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 1
  });
  const page = await context.newPage();
  
  const dashboardPath = 'file:///home/sandialinugroho/token-radar-repo/out/dashboard/index.html';
  
  // Board view
  await page.goto(dashboardPath, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/home/sandialinugroho/token-radar-repo/screenshots/1-board.png', fullPage: false });
  console.log('Captured 1-board.png');
  
  // Detail view - click first row
  await page.click('tbody tr:first-child');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/home/sandialinugroho/token-radar-repo/screenshots/2-detail.png', fullPage: false });
  console.log('Captured 2-detail.png');
  
  // Filtered view - search for "lending"
  await page.fill('#q', 'lending');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/home/sandialinugroho/token-radar-repo/screenshots/3-filtered.png', fullPage: false });
  console.log('Captured 3-filtered.png');
  
  await browser.close();
})();