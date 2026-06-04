/* eslint-disable testing-library/prefer-screen-queries */
const {describe, test, expect} = require('@playwright/test');

describe('Check the webui', () => {
    test('Check products', async({page}) => {
        await page.goto('');
        await expect(page.getByText('PRODUCTS')).toBeVisible();
    });
    test('Check shoppingcart', async({page}) => {
        await page.goto('');
        await page.getByText('ADD TO CART').first().click();
        await expect(page.getByText('Quantity:')).toBeVisible();
    })
})