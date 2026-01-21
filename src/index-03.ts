import { chromium } from '@playwright/test';
import cron from 'node-cron';

async function run() {
  const browser = await chromium.launch({
    headless: false // показывать Chrome
  });

  const page = await browser.newPage();

  // Open
  await page.goto('https://*/');

  // await page.waitForSelector('.booking');

  console.log('--------Click 1 Date is: ', new Date());
  await page.click('//div[contains(text(),"Asistencia ")]');

  // Wait for loading
  // await page.waitForLoadState('networkidle');

  await page.waitForSelector('.timeslots div:last-child button');

  // Click
  console.log('--------Date is: ', new Date());
  await page.click('.timeslots div:last-child button');

  // Screenshot
  // await page.screenshot({ path: 'src/photos/result.png' });

  // await browser.close();
}

cron.schedule('57 39 13 * * *', () => {
  console.log('Запуск ровно в 57 sec', new Date());
  run(); 
});




