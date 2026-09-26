import { chromium } from 'playwright';

export async function POST(req) {
  try {
    const body = await req.json();
    const { 
      firstName, 
      middleName, 
      lastName, 
      city, 
      state, 
      zipCode, 
      email, 
      brokerId 
    } = body;

    console.log(`Starting Automation for Broker: [${brokerId}]`);

    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    switch (brokerId) {
      case 'whitepages': {
        await page.goto('https://www.whitepages.com/suppression-requests', { waitUntil: 'domcontentloaded' });
        const fullName = [firstName, middleName, lastName].filter(Boolean).join(' ');
        await page.fill('#desktop-sticky-name-input', fullName);
        const locationStr = zipCode || `${city}, ${state}`.trim();
        await page.fill('#desktop-sticky-location-input', locationStr);
        await page.press('#desktop-sticky-location-input', 'Enter');
        await page.waitForTimeout(5000);
        break;
      }

      case 'fastpeoplesearch': {
        await page.goto('https://www.fastpeoplesearch.com/removal', { waitUntil: 'domcontentloaded' });
        
        const checkAgreement = await page.$('input[type="checkbox"]');
        if (checkAgreement) await checkAgreement.check();

        if (email) {
          const emailInput = await page.$('input[type="email"], input[name="email"]');
          if (emailInput) await emailInput.fill(email);
        }

        const nameInput = await page.$('input[name="name"], input[placeholder*="Name"]');
        if (nameInput) {
          const fullName = [firstName, lastName].filter(Boolean).join(' ');
          await nameInput.fill(fullName);
          await page.keyboard.press('Enter');
        }

        await page.waitForTimeout(5000);
        break;
      }

      case 'cyberbackgroundchecks': {
        await page.goto('https://www.cyberbackgroundchecks.com/removal', { waitUntil: 'domcontentloaded' });
        
        const checkAgreement = await page.$('input[type="checkbox"]');
        if (checkAgreement) await checkAgreement.check();

        if (email) {
          const emailInput = await page.$('input[type="email"], input[name="email"]');
          if (emailInput) await emailInput.fill(email);
        }

        const btn = await page.$('btn-primary, button[type="submit"]');
        if (btn) await btn.click();

        await page.waitForTimeout(5000);
        break;
      }

      default:
        console.warn(`No automated handler found for broker: ${brokerId}`);
    }

    await browser.close();
    return Response.json({ success: true, status: 'In Progress' });

  } catch (error) {
    console.error('Automation Handler Error:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
