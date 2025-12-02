/* Создать тест сьют используя DDT подход с негативными тест-кейсами по регистрации на сайте
https://anatoly-karpovich.github.io/demo-login-form/
Требования:
Страница регистрации:
  Username: обязательное, от 3 до 40 символов включительно, запрещены префиксные/постфиксные пробелы, как и имя состоящее из одних пробелов
  Password: обязательное, от 8 до 20 символов включительно, необходима хотя бы одна буква в верхнем и нижнем регистрах, пароль из одних пробелов запрещен
Страница логина:
  Username: обязательное
  Password: обязательное */


import test, { expect } from "@playwright/test";

const BASE_URL = "https://anatoly-karpovich.github.io/demo-login-form/";

const locators = {
  register: {
    openRegisterButton: "#registerOnLogin",
    usernameInput: "#userNameOnRegister",
    passwordInput: "#passwordOnRegister",
    submitButton: "#register",
    message: "#errorMessageOnRegister",
    backButton: "#backOnRegister",
    title: "#registerForm",
  },
  login: {
    usernameInput: "#userName",
    passwordInput: "#password",
    submitButton: "#submit",
    successMessage: "#successMessage",
    errorMessage: "#errorMessage",
    title: "#loginForm",
  },
};

const testData = {
  validUsername: "Alex",
  validPassword: "AlexStrong123",
  emptyUsername: "",
  emptyPassword: "",
  shortUsername: "Al",
  weakPassword: "pass",
  tooLongUsername: "A".repeat(41),
  tooLongPassword: "Ab" + "c".repeat(19),
  usernameLeadingSpace: " Alex",
  usernameTrailingSpace: "Alex ",
  usernameSpacesOnly: "   ",
  spacePassword: "        ",
  passwordNoUppercase: "shadowline9",
  passwordNoLowercase: "IRONBLAZE9",
};

interface ICase {
  username: string;
  password: string;
  message: MESSAGES;
  description: string;
}

export enum MESSAGES {
  SUCCESS = "Successfully registered! Please, click Back to return on login page",
  EMPTY_USERNAME = "Username is required",
  SHORT_USERNAME = "Username should contain at least 3 characters",
  LONG_USERNAME = "Please, provide valid data",
  SPACES_USERNAME = "Prefix and postfix spaces are not allowed is username",
  EMPTY_PASSWORD = "Password is required",
  SHORT_PASSWORD = "Password should contain at least 8 characters",
  LONG_PASSWORD = "Password must be less than or equal to 20 characters",
  NO_UPPERCASE_PASSWORD = "Password should contain at least one character in upper case",
  NO_LOWERCASE_PASSWORD = "Password should contain at least one character in lower case",
  INVALID_DATA = "Please, provide valid data",
}

test.describe("[HW-21] [Negative cases for registration form]", () => {
  const negativeCases: ICase[] = [
    {
      username: testData.emptyUsername,
      password: testData.validPassword,
      message: MESSAGES.EMPTY_USERNAME,
      description: "Register — Empty username prevents submission",
    },
    {
      username: testData.emptyUsername,
      password: testData.emptyPassword,
      message: MESSAGES.INVALID_DATA,
      description: "Register — Empty credentials are rejected",
    },
    {
      username: testData.shortUsername,
      password: testData.validPassword,
      message: MESSAGES.SHORT_USERNAME,
      description: "Register — Username shorter than 3 characters",
    },
    {
      username: testData.tooLongUsername,
      password: testData.validPassword,
      message: MESSAGES.LONG_USERNAME,
      description: "Register — Username longer than 40 characters",
    },
    {
      username: testData.usernameLeadingSpace,
      password: testData.validPassword,
      message: MESSAGES.SPACES_USERNAME,
      description: "Register — Username has leading spaces",
    },
    {
      username: testData.usernameTrailingSpace,
      password: testData.validPassword,
      message: MESSAGES.SPACES_USERNAME,
      description: "Register — Username has trailing spaces",
    },
    {
      username: testData.usernameSpacesOnly,
      password: testData.validPassword,
      message: MESSAGES.SPACES_USERNAME,
      description: "Register — Username contains only spaces",
    },
    {
      username: testData.validUsername,
      password: testData.emptyPassword,
      message: MESSAGES.EMPTY_PASSWORD,
      description: "Register — Empty password prevents submission",
    },
    {
      username: testData.validUsername,
      password: testData.weakPassword,
      message: MESSAGES.SHORT_PASSWORD,
      description: "Register — Password shorter than 8 characters",
    },
    {
      username: testData.validUsername,
      password: testData.tooLongPassword,
      message: MESSAGES.LONG_PASSWORD,
      description: "Register — Password longer than 20 characters",
    },
    {
      username: testData.validUsername,
      password: testData.passwordNoUppercase,
      message: MESSAGES.NO_UPPERCASE_PASSWORD,
      description: "Register — Password without uppercase characters",
    },
    {
      username: testData.validUsername,
      password: testData.passwordNoLowercase,
      message: MESSAGES.NO_LOWERCASE_PASSWORD,
      description: "Register — Password without lowercase characters",
    },
    {
      username: testData.validUsername,
      password: testData.spacePassword,
      message: MESSAGES.EMPTY_PASSWORD,
      description: "Register — Password contains only spaces",
    },
  ];

  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.locator(locators.login.title)).toBeVisible();
  });

  for (const { username, password, description, message } of negativeCases) {
    test(description, async ({ page }) => {
      await page.locator(locators.register.openRegisterButton).click();
      await expect(page.locator(locators.register.title)).toBeVisible();
      await page.locator(locators.register.usernameInput).fill(username);
      await page.locator(locators.register.passwordInput).fill(password);
      await page.locator(locators.register.submitButton).click();
      const messageLocator = page.locator(locators.register.message);
      await expect(messageLocator).toBeVisible();
      await expect(messageLocator).toHaveText(message);
    });
  }
});
