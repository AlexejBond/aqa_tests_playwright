import { test, expect } from "fixtures/business.fixture";
import { apiConfig } from "config/apiConfig";
import { NOTIFICATIONS } from "data/salesPortal/notifications";
import { generateProductData } from "data/salesPortal/products/generateProductData";
import { IProductResponse } from "data/types/product.types";
import { TAGS } from "data/tags";
import { convertToFullDateAndTime } from "utils/date.utils";

test.describe("[Sales Portal] [Products] [E2E Create]", () => {
  let productId = "";
  let token = "";

  test.afterEach(async ({ productsApiService }) => {
    if (productId) {
      await productsApiService.delete(token, productId);
      productId = "";
    }
  });

  test(
    "E2E - Create product and verify table entry",
    {
      tag: [TAGS.REGRESSION, TAGS.PRODUCTS],
    },
    async ({ loginUIService, homePage, productsListPage, addNewProductPage }) => {
      token = await loginUIService.loginAsAdmin();

      await homePage.clickOnViewModule("Products");
      await productsListPage.waitForOpened();
      await productsListPage.clickAddNewProduct();
      await addNewProductPage.waitForOpened();

      const productData = generateProductData();
      await addNewProductPage.fillForm(productData);

      const response = await addNewProductPage.interceptResponse<IProductResponse, []>(
        apiConfig.endpoints.products,
        addNewProductPage.clickSave.bind(addNewProductPage),
      );

      const createdProduct = response.body.Product;
      productId = createdProduct._id;

      await productsListPage.waitForOpened();
      await expect(productsListPage.toastMessage).toContainText(NOTIFICATIONS.PRODUCT_CREATED);
      await expect(productsListPage.tableRowByName(createdProduct.name)).toBeVisible();

      const [firstRow] = await productsListPage.getTableData();
      expect(firstRow).toEqual({
        name: createdProduct.name,
        price: createdProduct.price,
        manufacturer: createdProduct.manufacturer,
        createdOn: convertToFullDateAndTime(createdProduct.createdOn),
      });

      await expect(productsListPage.tableRowByIndex(0).locator("td").first()).toHaveText(createdProduct.name);
    },
  );
});
