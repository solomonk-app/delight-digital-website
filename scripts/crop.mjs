import { chromium } from 'playwright';

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1.5,
  reducedMotion: 'reduce',
});
const page = await ctx.newPage();
await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await page.evaluate(() => {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
});
await page.waitForTimeout(400);

const sections = page.locator('main > section');
const n = await sections.count();
console.log(`Capturing ${n} sections`);

for (let i = 0; i < n; i++) {
  const sec = sections.nth(i);
  const id = (await sec.getAttribute('id')) || `section`;
  const path = `screenshots/sec-${String(i + 1).padStart(2, '0')}-${id}.png`;
  await sec.scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  await sec.screenshot({ path });
  console.log(`✓ ${path}`);
}

await ctx.close();
await browser.close();
