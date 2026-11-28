
export class Addpropertypage {

    /**
     * @param {import('@playwright/test').Page} page
     */

    constructor(page) {

        this.page = page;

        // Add Property Listing Preferences & Information

        this.Addpropertybutton = page.getByRole('link', { name: 'Add Property' })

        this.dropdownopt = page.locator('[name="proptype"]');

        this.dropdownopt1 = page.locator("#listtype");

        this.propertylabel = page.locator("#proplabel");

        this.propertycategory = page.locator("#propcategory");

        // Replace with the actual price field locator
        this.propertyexpectedprice = page.locator('#propcost:visible');

        this.propertynoofbeds = page.locator("#propbeds");

        this.propertynoofbaths = page.locator("#propbaths");

        this.propertydist = page.locator("#district");

        this.propertylcn = page.locator("#proplocation");

        this.propertyaddrs = page.locator("#propaddress");


        // Add Property Summary

        this.summarydetls = page.locator("#introlabel");

        // Replace with the actual iframe editor locator
        this.text = page.frameLocator("iframe").locator("body");

        this.checkfilebox = page.locator("#userfile");

        this.sbmtbtn = page.locator("#sub_frmproperty");
    }
}
