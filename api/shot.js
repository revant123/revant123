// Photographs one of my live sites. Vercel's CDN keeps each photo for one hour.
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

const SITES = {
  quickkart: { url: 'https://quickkart-acdk.onrender.com', name: 'QuickKart' },
  quickserve: { url: 'https://quick-serve-rho.vercel.app', name: 'QuickServe' },
  plant: { url: 'https://plant-disease-recognition-web.vercel.app', name: '' },
};
const wait = ms => new Promise(r => setTimeout(r, ms));

export default async function handler(req, res) {
  const site = Object.hasOwn(SITES, req.query.site) ? SITES[req.query.site] : null;
  if (!site) return res.status(404).send('Unknown site');
  const phone = req.query.view === 'phone';
  let browser;
  try {
    browser = await puppeteer.launch({
      args: process.env.CHROME ? ['--no-sandbox'] : chromium.args,
      executablePath: process.env.CHROME || (await chromium.executablePath()),
      headless: 'shell',
      defaultViewport: phone ? { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { width: 1440, height: 900 },
    });
    const page = await browser.newPage();
    await page.emulateTimezone('Asia/Kolkata');
    const r = await page.goto(site.url, { waitUntil: 'domcontentloaded', timeout: 80000 });
    if (!r || !r.ok()) throw new Error('Site answered ' + r?.status());
    // Free hosting sleeps: wait until the real app, not the wake-up page, is showing.
    await page.waitForFunction(n => document.title.includes(n) && document.body.innerText.length > 80, { timeout: 60000 }, site.name);
    await page.waitForNetworkIdle({ idleTime: 800, timeout: 12000 }).catch(() => {});
    await wait(1500);
    const img = await page.screenshot({ type: 'jpeg', quality: 80 });
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600');
    res.send(Buffer.from(img));
  } catch (e) {
    console.error(req.query.site, e);
    res.setHeader('Cache-Control', 'public, s-maxage=120');
    res.status(503).send('Photo not available');
  } finally {
    await browser?.close().catch(() => {});
  }
}
