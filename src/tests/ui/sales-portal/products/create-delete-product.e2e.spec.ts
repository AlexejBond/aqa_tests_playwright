import { test, expect } from "fixtures/business.fixture";
import { apiConfig } from "config/apiConfig";
import { NOTIFICATIONS } from "data/salesPortal/notifications";
import { generateProductData } from "data/salesPortal/products/generateProductData";
import { IProductResponse } from "data/types/product.types";
import { TAGS } from "data/tags";

test.describe("[Sales Portal] [Products] [E2E Create/Delete]", () => {
  let productId = "";
  let token = "";
  let productName = "";

  test.afterEach(async ({ productsApiService }) => {
    if (productId) {
      await productsApiService.delete(token, productId);
      productId = "";
    }
  });

  test(
    "E2E - Create and delete product via UI",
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
      productName = createdProduct.name;

      await productsListPage.waitForOpened();
      await expect(productsListPage.toastMessage).toContainText(NOTIFICATIONS.PRODUCT_CREATED);
      await expect(productsListPage.tableRowByName(productName)).toBeVisible();

      await productsListPage.deleteButton(productName).click();
      await productsListPage.deleteModal.waitForOpened();
      await productsListPage.deleteModal.clickConfirm();
      await productsListPage.deleteModal.waitForClosed();
      await productsListPage.waitForOpened();

      await expect(productsListPage.toastMessage).toContainText(NOTIFICATIONS.PRODUCT_DELETED);
      await expect(productsListPage.tableRowByName(productName)).toHaveCount(0);

      // product deleted via UI, ensure afterEach does not try again
      productId = "";
    },
  );
});
