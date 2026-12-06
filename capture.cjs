'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const GAME_DIR = path.join(__dirname, 'game');
const SHOT_DIR = path.join(__dirname, 'screenshots');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function startServer() {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    const relPath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
    const filePath = path.resolve(GAME_DIR, relPath);

    if (!filePath.startsWith(GAME_DIR + path.sep)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const type = MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': type });
      res.end(data);
    });
  });

  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function saveShot(page, file, quality) {
  const options = { path: file, type: 'jpeg' };
  if (quality !== undefined) options.quality = quality;
  await page.screenshot(options);
  console.log(`${path.basename(file)}: ${fs.statSync(file).size} bytes`);
}

async function main() {
  const server = await startServer();
  fs.mkdirSync(SHOT_DIR, { recursive: true });

  let browser;
  try {
    const port = server.address().port;
    browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

    await page.goto(`http://127.0.0.1:${port}/`);
    await wait(800);
    await page.keyboard.press('Enter');
    await wait(2200);

    const canvas = page.locator('canvas');
    const box = await canvas.boundingBox();
    const size = await canvas.evaluate((el) => ({ width: el.width, height: el.height }));
    await page.mouse.click(
      box.x + (175 * box.width) / size.width,
      box.y + (465 * box.height) / size.height
    );
    await wait(3500);
    await saveShot(page, path.join(SHOT_DIR, '1-cover.jpg'), 82);

    const scriptedShots = [
      ['clock', '2-clock.jpg'],
      ['cat', '3-cat.jpg'],
      ['victory', '4-victory.jpg'],
    ];
    for (const [shotId, fileName] of scriptedShots) {
      await page.evaluate((id) => window.__mira.shot(id), shotId);
      await wait(800);
      await saveShot(page, path.join(SHOT_DIR, fileName));
    }
  } finally {
    if (browser) await browser.close().catch(() => {});
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
