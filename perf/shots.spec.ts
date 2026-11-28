/**
 * AC-1 evidence: screenshots of the panel and the unqualified drawer
 * (目标线清晰可见)。Runs the real built demo in Chromium.
 */
import { test } from '@playwright/test';
import { mkdirSync } from 'node:fs';

test('capture panel + drawer screenshots', async ({ page }) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 860, height: 980 });

  // 1) panel
  await page.goto('/?mockMsgs=0');
  await page.goto('/');
  await page.waitForSelector('[data-testid="completeness-panel"]');
  await page.waitForTimeout(1200); // echarts render settle
  mkdirSync('screenshots', { recursive: true });
  await page.screenshot({ path: 'screenshots/panel.png', fullPage: true });

  // 2) drawer opened
  await page.click('[data-testid="open-drawer-btn"]');
  await page.waitForSelector('[data-testid="unqualified-item"]');
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'screenshots/unqualified_drawer.png', fullPage: false });
});
