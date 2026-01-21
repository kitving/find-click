Создание проекта
npm init -y

npm install -D @playwright/test
npx playwright install chromium

chrome-automation/
├─ src/
│  └─ index.ts
├─ tsconfig.json
└─ package.json


tsconfig.json:
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "outDir": "dist"
  }
}

По тексту
await page.click('text=Каталог');

По CSS
await page.click('.menu-item.catalog');

По XPath
await page.click('//a[contains(text(),"Цены")]');

С ожиданием появления
await page.waitForSelector('.dropdown-menu');
await page.click('.dropdown-menu >> text=Настройки');



Запуск
npx ts-node src/index.ts
or
npm run go

(если нет ts-node:)
npm install -D ts-node typescript










