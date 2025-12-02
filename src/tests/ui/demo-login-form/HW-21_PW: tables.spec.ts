/*
Создать функцию getTableRow(page, email), которая возвращает строку в таблице по емейлу.
Например getTableRow(page, 'jsmith@gmail.com') => { "Last Name": "Smith", "First Name": "John", Email: "jsmith@gmail.com", Due: "$50.00", "Web Site": "http://www.jsmith.com" }
Создайте тест, проверяющий данную функцию, используя все емейлы из таблицы Example 2
Сайт: https://the-internet.herokuapp.com/tables
*/

import test, { expect, Page } from "@playwright/test";

const TABLES_URL = "https://the-internet.herokuapp.com/tables";

const selectors = {
  pageTitle: "h3",
  table: {
    container: "#table2",
    headers: "#table2 thead tr th",
    rows: "#table2 tbody tr",
    cells: "td",
  },
};

interface ITableRow {
  "Last Name": string;
  "First Name": string;
  Email: string;
  Due: string;
  "Web Site": string;
}

test.describe("[ HW-21 ] [ Tables ]", () => {
  const expectedTable: ITableRow[] = [
    {
      "Last Name": "Smith",
      "First Name": "John",
      Email: "jsmith@gmail.com",
      Due: "$50.00",
      "Web Site": "http://www.jsmith.com"
    },
    {
      "Last Name": "Bach",
      "First Name": "Frank",
      Email: "fbach@yahoo.com",
      Due: "$51.00",
      "Web Site": "http://www.frank.com"
    },
    {
      "Last Name": "Doe",
      "First Name": "Jason",
      Email: "jdoe@hotmail.com",
      Due: "$100.00",
      "Web Site": "http://www.jdoe.com"
    },
    {
      "Last Name": "Conway",
      "First Name": "Tim",
      Email: "tconway@earthlink.net",
      Due: "$50.00",
      "Web Site": "http://www.timconway.com"
    }
  ];

  test.beforeEach(async ({ page }) => {
    await page.goto(TABLES_URL);
    await expect(page.locator(selectors.pageTitle)).toBeVisible();
  });

  async function getTableRow(page: Page, email: string): Promise<Record<string, string>> {
    const headerLocator = page.locator(selectors.table.headers);
    const rowLocator = page.locator(selectors.table.rows).filter({ hasText: email });
    const cells = rowLocator.locator(selectors.table.cells);

    const headerCount = await headerLocator.count();
    const result: Record<string, string> = {};

    for (let i = 0; i < headerCount - 1; i++) {
      const key = (await headerLocator.nth(i).textContent())?.trim() || `Column ${i}`;
      const value = (await cells.nth(i).textContent())?.trim() || "";
      result[key] = value;
    }

    return result;
  }

  for (const row of expectedTable) {
    test(`getTableRow returns Example 2 data for ${row.Email}`, async ({ page }) => {
      const rowFromPage = await getTableRow(page, row.Email);
      expect(rowFromPage).toEqual(row);
    });
  }
});
