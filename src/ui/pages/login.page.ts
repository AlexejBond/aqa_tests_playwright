import { ICredentials } from "data/types/credentials.types";
import { SalesPortalPage } from "./salesPortal.page";

export class LoginPage extends SalesPortalPage {
  readonly emailInput = this.page.locator("#emailinput");
  readonly loginForm = this.page.locator("//form");
  readonly passwordInput = this.page.locator("#passwordinput");
  readonly pageTitle = this.page.getByText("Sign in with");
  readonly loginButton = this.page.locator("button[type='submit']");
  readonly uniqueElement = this.page.locator("#signInPage");

  async fillCredentials(credentials: Partial <ICredentials> ) {
    if (credentials.username) await this.emailInput.fill(credentials.username);
    if (credentials.password) await this.passwordInput.fill(credentials.password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }
}