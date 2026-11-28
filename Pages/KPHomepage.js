
export class KPHomepage {

    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
           this.logobtn = page.getByRole('img', { name: 'Kerala Property' })

        // Home page locators
        this.HometextProperties = page.getByRole('heading', {
            name: 'My Properties'
        });

        this.Homename = page.getByRole('heading', {
            name: 'Aryag'
        });

      this.myaccountnamebtn = page.getByRole('heading', {
            name: 'Aryag'

     });
    }
}
