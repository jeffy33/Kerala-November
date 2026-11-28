import { test, expect } from '../Fixtures/test-fixture';

test.describe("Addpropertypage", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("https://keralaproperty.in/member/add-property/");
        await expect(page).toHaveURL(/add-property/);
    });

    test("Verify Add Property page", async ({ page }) => {
        await expect(page).toHaveURL(/add-property/);
    });

    test("Verify AddProperty Listing Preferences", async ({ Addpropertypage }) => {

        // Listing type
        await expect(Addpropertypage.dropdownopt).toBeVisible();
        await Addpropertypage.dropdownopt.selectOption({ value: "sale" });

        // Property label
        await Addpropertypage.propertylabel.fill("arya");

        // Property category
        await Addpropertypage.propertycategory.selectOption({ label: "House" });

        // Expected price
        await Addpropertypage.propertyexpectedprice.fill("1000");

        // Bedrooms and bathrooms
        await Addpropertypage.propertynoofbeds.fill("5");
        await Addpropertypage.propertynoofbaths.fill("7");

        // District and location
        await Addpropertypage.propertydist.selectOption({ label: "Pathanamthitta" });
        await Addpropertypage.propertylcn.selectOption({ label: "Aranmula" });

        // Address
        await Addpropertypage.propertyaddrs.fill("abcd123");

        // Summary details
        await expect(Addpropertypage.summarydetls).toBeVisible();
        await Addpropertypage.summarydetls.fill("Test123");

        // Additional text
        await Addpropertypage.text.fill("Raman");

        // File upload - replace with your actual file path
        await Addpropertypage.checkfilebox.setInputFiles(
            "C:/Users/HP/Pictures/Screenshots/Screenshot (2).png"
        );

        // Submit
        await expect(Addpropertypage.sbmtbtn).toBeVisible();
        await Addpropertypage.sbmtbtn.click();

    });

});