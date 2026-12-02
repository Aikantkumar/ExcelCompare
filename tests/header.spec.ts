import { test, expect } from '@playwright/test';

const BASE = process.env.BASE_URL || 'http://localhost:4321';
const PAGES = ['/', '/compare', '/de', '/fr/compare', '/ja'];
const WIDTHS = [360, 768, 1024, 1280, 1366, 1440, 1920];
const THEMES: ('dark' | 'light')[] = ['dark', 'light'];

function initTheme(theme: string): string {
  return `window.localStorage.setItem('theme', '${theme}'); document.documentElement.setAttribute('data-theme', '${theme}');`;
}

test.describe('header', () => {
  for (const pageName of PAGES) {
    for (const width of WIDTHS) {
      for (const theme of THEMES) {
        test(`${pageName} @ ${width} ${theme}: no scroll, single-line nav, no overlap, launch flush right`, async ({ page }) => {
          await page.addInitScript(initTheme(theme));
          await page.setViewportSize({ width, height: 900 });
          await page.goto(`${BASE}${pageName}`, { waitUntil: 'networkidle' });
          await page.waitForTimeout(1000);

          // 1. no horizontal page scroll
          const overflow = await page.evaluate(() => ({
            iw: window.innerWidth,
            sw: document.documentElement.scrollWidth,
          }));
          expect(overflow.sw).toBeLessThanOrEqual(overflow.iw + 1);

          // 2. every desktop nav link is a single line
          if (width >= 1024) {
            const links = page.locator('nav[aria-label="Main Navigation"] a');
            await expect(links).toHaveCount(7);
            const metrics = await links.evaluateAll((els) =>
              els.map((el) => {
                const b = el.getBoundingClientRect();
                const cs = getComputedStyle(el);
                const lineH = parseFloat(cs.fontSize) * parseFloat(cs.lineHeight);
                return { h: Math.round(b.height * 100) / 100, lineH: Math.round(lineH * 100) / 100 };
              })
            );
            for (const m of metrics) {
              expect(m.h).toBeLessThanOrEqual(m.lineH + 2);
            }
          }

          // 3. wordmark, nav, actions do not overlap (desktop)
          if (width >= 1024) {
            const wordmark = page.locator('header div.shrink-0 > a');
            const nav = page.locator('nav[aria-label="Main Navigation"]');
            const actions = page.locator('header .ml-auto');
            const wBox = await wordmark.boundingBox();
            const nBox = await nav.boundingBox();
            const aBox = await actions.boundingBox();
            expect(wBox).not.toBeNull();
            expect(nBox).not.toBeNull();
            expect(aBox).not.toBeNull();
            if (wBox && nBox) expect(wBox.x + wBox.width).toBeLessThanOrEqual(nBox.x + 1);
            if (nBox && aBox) expect(nBox.x + nBox.width).toBeLessThanOrEqual(aBox.x + 1);
          }

          // 4. LAUNCH TOOL: hidden below sm, flush right at >= 1366
          const btn = page.locator('.btn-header-launch');
          if (width < 640) {
            await expect(btn).not.toBeVisible();
          } else {
            await expect(btn).toBeVisible();
            if (width >= 1366) {
              const container = page.locator('header > div');
              const cBox = await container.boundingBox();
              const bBox = await btn.boundingBox();
              expect(bBox).not.toBeNull();
              if (cBox && bBox) {
                // container right padding edge = content-box right edge (px-8 = 32px at lg+)
                expect(bBox.x + bBox.width).toBeGreaterThanOrEqual(cBox.x + cBox.width - 32 - 3);
              }
            }
          }

          // 5. language dropdown: opens, stays in viewport, closes on Escape and outside click
          if (pageName === '/' && theme === 'dark') {
            const trigger = page.locator('.header-lang-trigger');
            await expect(trigger).toBeVisible();
            await trigger.click();
            const dropdown = page.locator('header div.absolute');
            await expect(dropdown).toBeVisible();
            const dBox = await dropdown.boundingBox();
            expect(dBox).not.toBeNull();
            if (dBox) {
              expect(dBox.x).toBeGreaterThanOrEqual(0);
              expect(dBox.y).toBeGreaterThanOrEqual(0);
              expect(dBox.x + dBox.width).toBeLessThanOrEqual(width + 1);
              expect(dBox.y + dBox.height).toBeLessThanOrEqual(900 + 1);
            }
            await page.keyboard.press('Escape');
            await expect(dropdown).not.toBeVisible();

            await trigger.click();
            await expect(dropdown).toBeVisible();
            await page.evaluate(() => document.dispatchEvent(new PointerEvent('pointerdown', { target: document.body })));
            await expect(dropdown).not.toBeVisible();
          }
        });
      }
    }
  }
});

test.describe('header screenshots @ 1366', () => {
  const CASES: { page: string; label: string; theme: string }[] = [
    { page: '/', label: 'en', theme: 'dark' },
    { page: '/', label: 'en', theme: 'light' },
    { page: '/de', label: 'de', theme: 'dark' },
    { page: '/de', label: 'de', theme: 'light' },
  ];

  for (const c of CASES) {
    test(`screenshot ${c.label} ${c.theme}`, async ({ page }) => {
      await page.addInitScript(initTheme(c.theme));
      await page.setViewportSize({ width: 1366, height: 900 });
      await page.goto(`${BASE}${c.page}`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(1000);
      const header = page.locator('header');
      const box = await header.boundingBox();
      expect(box).not.toBeNull();
      if (box) {
        await page.screenshot({
          path: `test-results/header-1366-${c.label}-${c.theme}.png`,
          clip: { x: box.x, y: box.y, width: box.width, height: box.height },
        });
      }
    });
  }
});
