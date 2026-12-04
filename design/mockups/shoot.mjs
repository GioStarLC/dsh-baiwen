import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)
const { chromium } = require('/Users/luocheng/Desktop/dsh-popup/node_modules/playwright-core')

const here = dirname(fileURLToPath(import.meta.url))
const executablePath = '/Users/luocheng/Library/Caches/ms-playwright/chromium-1217/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'

const pages = [
  ['01-library.html', '01-library.png'],
  ['02-question.html', '02-question.png'],
  ['03-gate.html', '03-gate.png'],
  ['04-entry-dark.html', '04-entry-dark.png'],
]

const browser = await chromium.launch({ executablePath, headless: true })
for (const [file, out] of pages) {
  const page = await browser.newPage({
    viewport: { width: 1680, height: 1050 },
    deviceScaleFactor: 1.5,
  })
  await page.goto(pathToFileURL(join(here, file)).href, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(350)
  await page.screenshot({ path: join(here, 'shots', out) })
  console.log('shot', out)
  await page.close()
}
await browser.close()
