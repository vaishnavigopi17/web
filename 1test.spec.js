const { test, expect } = require('@playwright/test');
test('Open Google Website', async({ page }) => {
    await page.goto('https://www.facebook.com');
    await expect(page).toHaveTitle(/Facebook/);

    console.log('facebook opended successfully');
    await page.pause();


});