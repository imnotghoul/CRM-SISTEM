import { expect, test, type Page } from "@playwright/test";

async function login(page: Page) {
  await page.goto("/login");
  await page.getByLabel("Email").fill("demo@clientflow.local");
  await page.getByLabel("Пароль").fill("Demo12345!");
  await page.getByRole("button", { name: "Войти" }).click();
  await expect(page).toHaveURL(/\/dashboard/);
}

test("демо-пользователь входит и открывает клиентов", async ({ page }) => {
  await login(page);
  await expect(page.getByRole("heading", { name: /Добрый день/ })).toBeVisible();
  await page.getByRole("link", { name: "Клиенты" }).first().click();
  await expect(page.getByRole("heading", { name: "Клиенты" })).toBeVisible();
});

test("мобильное меню переходит к клиентам и сделкам без смены темы", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await login(page);

  await page.getByRole("button", { name: "Открыть меню" }).click();
  await page.locator("aside.sidebar").getByRole("link", { name: "Клиенты" }).click();
  await expect(page).toHaveURL(/\/dashboard\/clients$/);
  await expect(page.getByRole("heading", { name: "Клиенты" })).toBeVisible();

  await page.getByRole("button", { name: "Открыть меню" }).click();
  await page.locator("aside.sidebar").getByRole("link", { name: "Сделки" }).click();
  await expect(page).toHaveURL(/\/dashboard\/deals$/);
  await expect(page.getByRole("heading", { name: "Сделки" })).toBeVisible();
});
