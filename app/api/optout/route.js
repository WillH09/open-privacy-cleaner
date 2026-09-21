import { chromium } from 'playwright';

export async function POST(req) {
  try {
    const body = await req.json();
    const { firstName, lastName, city, state, email, brokerId } = body;

    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    await page.goto('https://www.whitepages.com/suppression-requests');
    await page.waitForTimeout(3000);
    await browser.close();

    return Response.json({ success: true, status: 'In Progress' });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
