import { expect, type Page } from '@playwright/test';

/** Fails if the page can scroll horizontally at the current viewport. */
export async function expectNoHorizontalOverflow(page: Page) {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth, 'horizontal overflow').toBeLessThanOrEqual(clientWidth);
}

export const pages = [
  { path: './', lang: 'he', dir: 'rtl' },
  { path: 'en/', lang: 'en', dir: 'ltr' },
] as const;
