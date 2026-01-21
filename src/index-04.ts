import cron from 'node-cron';
import { chromium } from 'playwright';

let browser: any;
let page: any;
let service: any;
let slot: any;

async function init(): Promise<void> {
  browser = await chromium.launch({
    headless: false, // ПОКАЗЫВАЕМ Chrome
    args: [
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage'
    ]
  });

  page = await browser.newPage();

  await page.goto(
    'https://#/',
    { waitUntil: 'domcontentloaded' }
  );
  // Блокируем тяжёлые ресурсы
  // await page.route('**/*', (route: any) => {
  //   const t: any = route.request().resourceType();
  //   if (['image', 'font', 'stylesheet'].includes(t)) {
  //     route.abort();
  //   } else {
  //     route.continue();
  //   }
  // });
}

async function clickFast(): Promise<void> {
  
  service = page.getByText(
    'Asistencia ',
    { exact: false }
  );

  slot = page.locator('.timeslots button').last();

  await service.click();

  const start: any = Date.now();

  for (;;) {
    if (await slot.count() > 0) {
      await slot.click();
      console.log('Slot clicked', Date.now() - start, 'ms');
      break;
    }
  }
}

(async (): Promise<void> => {
  await init();
  
  //console.log('🚀 Start race', new Date());
  //await clickFast();

  cron.schedule('0 10 13 * * *', async (): Promise<void> => {
    console.log('🚀 Start race', new Date());
    await clickFast();
  });
})();

