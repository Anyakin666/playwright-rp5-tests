const { test, expect } = require('@playwright/test');
//1 проверка на текст
test('На главной странице rp5.ru отображается заголовок о 243 странах', async ({ page }) => {
  await page.goto('https://rp5.ru/');

  await expect(
    page.getByText(/Погода в 243 странах мира|Weather for 243 countries/i)
  ).toBeVisible();
});


//2 проверка формы
test('Форма поиска находит город Петрозаводск и показывает два варианта', async ({ page }) => {
  await page.goto('https://rp5.ru/');

  await page.locator('#searchStr').click();
  await page.locator('#searchStr').fill('Petrozavodsk');
  await page.locator('#searchButton').click();

  //поиск вернул 2 варианта
  await expect(
    page.getByText('Petrozavodsk', { exact: true }).first()
  ).toBeVisible({ timeout: 10000 });

  await expect(
    page.getByText('Petrozavodsk (weather station)', { exact: true })
  ).toBeVisible();
});

// 3 переход на другую страницу
test('Клик по результату поиска открывает страницу города', async ({ page }) => {
  await page.goto('https://rp5.ru/');

  await page.locator('#searchStr').click();
  await page.locator('#searchStr').fill('Petrozavodsk');
  await page.locator('#searchButton').click();

  await page.getByRole('link', { name: /Petrozavodsk/i }).first().click();

  // переход на страницу
  await expect(page).toHaveURL(/Petrozavodsk/i);
  await expect(
    page.getByText(/Petrozavodsk/i).first()
  ).toBeVisible();
});