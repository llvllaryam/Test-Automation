import { test, expect } from '@playwright/test';

test('git | add free sample book after login and delete course', async ({ page }) => {
  // ===== صفحه اصلی =====
  await page.goto('https://www.git.ir//');
  await page.waitForTimeout(2000);

  // ===== ورود =====
  const loginButton = page.locator('span.d-none.d-lg-inline-block:has-text("ورود | ثبت‌نام")');
  await loginButton.waitFor({ state: 'visible', timeout: 10000 });
  await loginButton.click();
  await page.waitForTimeout(2000);

  const phoneInput = page.locator('#email_or_mobile');
  await phoneInput.fill('09336700297');

  const submitButton = page.locator('button.btn.btn-git-purple.btn-lg.mt-3.w-100:has-text("ورود / ثبت نام")');
  await submitButton.click();

  const passwordInput = page.locator('#password');
  await passwordInput.fill('Xx123456');

  const submitButton1 = page.locator('button.btn.btn-git-purple.btn-lg.mt-3.w-100:has-text("تایید")');
  await submitButton1.click();

  await page.waitForTimeout(3000);

  // ===== باز کردن منوی "حساب کاربری" =====
  const accountLink = page.locator('a.nav-link.dropdown-toggle', { hasText: 'حساب کاربری' });
  await accountLink.hover();
  await accountLink.click();

  const accountMenu = page.locator('li.nav-item.dropdown', {
    has: page.locator('a.nav-link', { hasText: 'حساب کاربری' }),
  });
  const dropdownMenu = accountMenu.locator('ul.dropdown-menu');
  const myCourses = dropdownMenu.locator('a.dropdown-item', { hasText: 'دوره های من' });
  await myCourses.click({ force: true });
  await page.waitForTimeout(3000);

  // ===== اسکرین‌شات قبل از حذف =====
  await page.screenshot({ path: './my-screenshots/before-delete.png', fullPage: true });

  // ===== شنیدن alert قبل از کلیک روی حذف =====
  page.on('dialog', async dialog => {
    console.log('Alert message:', dialog.message());
    await dialog.accept(); // تایید alert
  });

  // ===== رفتن به صفحه دوره‌ها و حذف =====
  await page.goto('https://git.ir/profile/my-courses/?sort=mycourse-last-updated');
  await page.waitForTimeout(2000);

  const deleteButton = page.locator('button.delete-course-btn[data-id="473224"]');
  await expect(deleteButton).toBeVisible({ timeout: 5000 });
  await deleteButton.click();

  // ===== اسکرین‌شات بعد از حذف =====
  await page.waitForTimeout(2000);
  await page.screenshot({ path: './my-screenshots/after-delete.png', fullPage: true });

  console.log('✅ حذف دوره انجام شد و اسکرین‌شات‌ها گرفته شد');
});
