const { chromium } = require('playwright');

const seeds = [16, 17, 18, 19, 20, 21, 22, 23, 24, 25];

(async () => {
  const browser = await chromium.launch();
  let grandTotal = 0;

  for (const seed of seeds) {
    const page = await browser.newPage();
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;
    await page.goto(url, { waitUntil: 'networkidle' });

    // Grab all numbers inside all <table> elements on the page
    const numbers = await page.$$eval('table td', cells =>
      cells
        .map(td => parseFloat(td.textContent.trim()))
        .filter(n => !isNaN(n))
    );

    const seedSum = numbers.reduce((a, b) => a + b, 0);
    console.log(`Seed ${seed}: sum = ${seedSum}`);
    grandTotal += seedSum;

    await page.close();
  }

  console.log(`TOTAL SUM OF ALL TABLES: ${grandTotal}`);
  await browser.close();
})();
