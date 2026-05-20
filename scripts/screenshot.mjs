import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const urls = process.argv.slice(2);
if (urls.length === 0) {
  console.error('Usage: node scripts/screenshot.mjs <url1> [url2 ...]');
  process.exit(1);
}

await mkdir('screenshots', { recursive: true });

const browser = await chromium.launch();
for (const url of urls) {
  const u = new URL(url);
  const safeName = (u.pathname.replaceAll('/', '_') || '_root') + '.png';

  for (const [label, viewport] of [
    ['desktop', { width: 1440, height: 900 }],
    ['mobile', { width: 390, height: 844 }],
  ]) {
    const ctx = await browser.newContext({
      viewport,
      deviceScaleFactor: 2,
      reducedMotion: 'reduce', // trips the CSS that bypasses the IntersectionObserver fade-in
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });

    // Force any remaining reveal elements visible (belt and braces).
    await page.evaluate(() => {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
    });
    await page.waitForTimeout(400);

    const path = `screenshots/${label}${safeName}`;
    await page.screenshot({ path, fullPage: true });
    console.log(
      `✓ ${label.padEnd(7)} ${url} → ${path}${errors.length ? ` (errors: ${errors.length})` : ''}`
    );
    if (errors.length) errors.forEach((e) => console.log('  · ' + e));
    await ctx.close();
  }
}
await browser.close();
