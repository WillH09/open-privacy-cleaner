import { chromium } from 'playwright';

export async function POST(req) {
  try {
    const { firstName, lastName, city, state, email, brokerId, age, phone, zipCode, middleName } = req.json();

    console.log('Profile Fields:', {
      firstName,
      lastName,
      city,
      state,
      email,
      brokerId,
      age,
      phone,
      zipCode,
      middleName,
    });

    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    await page.goto('https://www.whitepages.com/suppression-requests');
    await page.waitForTimeout(3000);
    await browser.close();

    return Response.json({ success: true, status: 'In Progress' });
  } catch (error) {
    console.error('Error:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
