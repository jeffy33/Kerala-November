import { test as base, expect } from "@playwright/test";
import { KPloginpage } from "../Pages/KPloginpage";
import { KPHomepage } from "../Pages/KPHomepage";
import { Addpropertypage } from "../Pages/Addpropertypage";
export const test = base.extend({
  // Login fixture
  login: async ({ page }, use) => {
    const login = new KPloginpage(page);
    await use(login);
  },

  // Homepage fixture
  Homepage: async ({ page }, use) => {
    const Home = new KPHomepage(page);
    await use(Home);
  },
  //Addpropertypage fixture
  Addpropertypage: async ({ page }, use) => {
    const Addproperty = new Addpropertypage(page);
    await use(Addproperty);
  },
});

export { expect };
