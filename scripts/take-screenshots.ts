import { chromium } from 'playwright';

const BASE_URL = 'https://venturevaultspace.vercel.app';
const OUTPUT_DIR = './public/images/product-hunt';

async function takeScreenshots() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2, // Retina quality
  });
  const page = await context.newPage();

  console.log('Taking screenshots for Product Hunt...\n');

  // 1. Homepage Hero
  console.log('1/5 - Homepage hero...');
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({
    path: `${OUTPUT_DIR}/01-homepage-hero.png`,
    clip: { x: 0, y: 0, width: 1440, height: 900 }
  });
  console.log('   ✓ Saved: 01-homepage-hero.png');

  // 2. Browse Ideas Page
  console.log('2/5 - Browse ideas page...');
  await page.goto(`${BASE_URL}/browse`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000); // Wait for ideas to load
  await page.screenshot({
    path: `${OUTPUT_DIR}/02-browse-ideas.png`,
    clip: { x: 0, y: 0, width: 1440, height: 900 }
  });
  console.log('   ✓ Saved: 02-browse-ideas.png');

  // 3. AI Research Interface
  console.log('3/5 - AI Research interface...');
  await page.goto(`${BASE_URL}/ai-research`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({
    path: `${OUTPUT_DIR}/03-ai-research.png`,
    clip: { x: 0, y: 0, width: 1440, height: 900 }
  });
  console.log('   ✓ Saved: 03-ai-research.png');

  // 4. Idea Detail Page - need to find an idea first
  console.log('4/5 - Idea detail page...');
  await page.goto(`${BASE_URL}/browse`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Click on the first idea card
  const ideaCard = page.locator('a[href^="/idea/"]').first();
  if (await ideaCard.count() > 0) {
    await ideaCard.click();
    await page.waitForTimeout(2000);
    await page.screenshot({
      path: `${OUTPUT_DIR}/04-idea-detail.png`,
      clip: { x: 0, y: 0, width: 1440, height: 900 }
    });
    console.log('   ✓ Saved: 04-idea-detail.png');

    // 5. Scroll down to see more content (customer personas, etc)
    console.log('5/5 - Idea detail with analysis...');
    await page.evaluate(() => window.scrollBy(0, 800));
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: `${OUTPUT_DIR}/05-idea-analysis.png`,
      clip: { x: 0, y: 0, width: 1440, height: 900 }
    });
    console.log('   ✓ Saved: 05-idea-analysis.png');
  } else {
    console.log('   ⚠ No idea cards found, skipping detail screenshots');
  }

  await browser.close();

  console.log('\n✅ All screenshots saved to:', OUTPUT_DIR);
  console.log('\nFiles created:');
  console.log('  - 01-homepage-hero.png');
  console.log('  - 02-browse-ideas.png');
  console.log('  - 03-ai-research.png');
  console.log('  - 04-idea-detail.png');
  console.log('  - 05-idea-analysis.png');
}

takeScreenshots().catch(console.error);
