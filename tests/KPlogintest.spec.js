import {test,expect} from '../Fixtures/test-fixture';
test.describe("LOGIN",async()=>
{

test.beforeEach("URL loading", async ({ page }) => {
    await page.goto(process.env.BASEURL);
    login = new KPloginpage(page);
});
});


test ("invalid login",async({page})=>
{
await login.setValues("ar123@","123");
await login.loginclick();
await expect(page).toHaveURL("https://keralaproperty.in/member/login/");
});

test("Verify logo is visible", async () => {
    await expect(login.logobtn).toBeVisible();
});

test("Logo navigate to the home page while clicking", async ({ page }) => {

    await login.logoclick();

    await expect(page).toHaveURL(
        "https://keralaproperty.in/");
       
});