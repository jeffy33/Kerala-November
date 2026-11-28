import {test,expect} from '../Fixtures/test-fixture';

test.describe("Homepage", () => {

    test.beforeEach( "URL loading",async ({ page }) => {

        await page.goto("https://keralaproperty.in/member/myhome/");
    });

  test("Verify Home text properties", async ({ Homepage }) => {
    await expect(Homepage.HometextProperties)
        .toHaveText('My Properties');
});

test("Verify my name", async ({ Homepage }) => {
    await expect(Homepage.Homename)
        .toHaveText('Aryag');
});

test("Verify my account button", async ({ Homepage }) => {
    await expect(Homepage.myaccountnamebtn)
        .toBeVisible();
});
});
