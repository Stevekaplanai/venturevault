import { test, expect } from '@playwright/test';

const BASE_URL = 'https://venturevaultspace.vercel.app';

test.describe('IdeaBrowser Alternative Page', () => {
  test('should load and display FREE messaging', async ({ page }) => {
    await page.goto(`${BASE_URL}/ideabrowser-alternative`);

    // Check H1 contains "IdeaBrowser Alternative"
    const h1 = page.locator('h1');
    await expect(h1).toContainText('IdeaBrowser Alternative');

    // Check FREE messaging is present
    await expect(page.getByText('100% FREE Forever').first()).toBeVisible();
    await expect(page.locator('h1')).toContainText('FREE');
  });

  test('should display comparison table', async ({ page }) => {
    await page.goto(`${BASE_URL}/ideabrowser-alternative`);

    // Check comparison heading exists (use first() to handle multiple matches)
    await expect(page.getByRole('heading', { name: /VentureVault vs IdeaBrowser/i }).first()).toBeVisible();
    await expect(page.getByText('FREE vs Paid').first()).toBeVisible();
  });

  test('should have CTA buttons', async ({ page }) => {
    await page.goto(`${BASE_URL}/ideabrowser-alternative`);

    // Check CTA buttons exist (use first() for multiple matches)
    await expect(page.getByRole('link', { name: /Start FREE Now/i }).first()).toBeVisible();
  });
});

test.describe('VentureVault vs IdeaBrowser Page', () => {
  test('should load with comparison content', async ({ page }) => {
    await page.goto(`${BASE_URL}/vs-ideabrowser`);

    // Check H1 with comparison title
    const h1 = page.locator('h1');
    await expect(h1).toContainText('VentureVault vs IdeaBrowser');

    // Check pricing comparison is visible
    await expect(page.getByText('$0 FREE')).toBeVisible();
    await expect(page.getByText('$99/mo', { exact: true })).toBeVisible();
  });

  test('should display detailed feature comparison', async ({ page }) => {
    await page.goto(`${BASE_URL}/vs-ideabrowser`);

    // Check feature categories
    await expect(page.getByText('Pricing & Access')).toBeVisible();
    await expect(page.getByText('AI & Research Tools')).toBeVisible();
    await expect(page.getByText('Business Planning')).toBeVisible();
  });

  test('should have working navigation links', async ({ page }) => {
    await page.goto(`${BASE_URL}/vs-ideabrowser`);

    // Check that Learn More link goes to alternative page
    const learnMoreLink = page.getByRole('link', { name: 'Learn More' });
    await expect(learnMoreLink).toBeVisible();
    await expect(learnMoreLink).toHaveAttribute('href', '/ideabrowser-alternative');
  });
});

test.describe('IdeaBrowser Free Page', () => {
  test('should load and display FREE messaging', async ({ page }) => {
    await page.goto(`${BASE_URL}/ideabrowser-free`);

    // Check H1 contains "IdeaBrowser Free"
    const h1 = page.locator('h1');
    await expect(h1).toContainText('IdeaBrowser Free');

    // Check FREE messaging
    await expect(page.getByText('100% FREE Forever').first()).toBeVisible();
  });

  test('should have SEO meta tags', async ({ page }) => {
    await page.goto(`${BASE_URL}/ideabrowser-free`);

    // Check title includes IdeaBrowser Free
    await expect(page).toHaveTitle(/IdeaBrowser Free/i);
  });

  test('should display FAQ section', async ({ page }) => {
    await page.goto(`${BASE_URL}/ideabrowser-free`);

    // Check FAQ section exists
    await expect(page.getByText('Is VentureVault really free')).toBeVisible();
  });

  test('should have internal links to other pages', async ({ page }) => {
    await page.goto(`${BASE_URL}/ideabrowser-free`);

    // Check internal links exist
    await expect(page.getByRole('link', { name: /IdeaBrowser Alternative/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /VentureVault vs IdeaBrowser/i }).first()).toBeVisible();
  });
});

test.describe('Footer Compare Links', () => {
  test('should have compare section in footer', async ({ page }) => {
    await page.goto(BASE_URL);

    // Check footer has Compare section with all IdeaBrowser links
    await expect(page.getByText('IdeaBrowser Free')).toBeVisible();
    await expect(page.getByText('IdeaBrowser Alternative')).toBeVisible();
    await expect(page.getByText('VentureVault vs IdeaBrowser')).toBeVisible();
  });
});

test.describe('SEO Elements', () => {
  test('sitemap.xml should be accessible', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/sitemap.xml`);
    expect(response?.status()).toBe(200);
  });

  test('robots.txt should be accessible', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/robots.txt`);
    expect(response?.status()).toBe(200);
  });
});
