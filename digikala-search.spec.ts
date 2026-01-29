import { test, expect } from '@playwright/test';

test('git.ir | add free sample book after login and delete course', async ({ page }) => {

   //await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('https://www.git.ir//');
  await page.waitForTimeout(2000);

  // ورود
  const loginButton = page.locator('span.d-none.d-lg-inline-block:has-text("ورود | ثبت‌نام")');
  await loginButton.waitFor({ state: 'visible', timeout: 10000 });
  await loginButton.click();
 // await page.waitForTimeout(2000);
  console.log('✅ کلیک روی "ورود | ثبت‌نام"');

  const phoneInput = page.locator('#email_or_mobile');
  await phoneInput.waitFor({ state: 'visible', timeout: 10000 });
  await phoneInput.fill('09336700297');

  const submitButton = page.locator('button.btn.btn-git-purple.btn-lg.mt-3.w-100:has-text("ورود / ثبت نام")');
  await submitButton.click();

  const passwordInput = page.locator('#password');
  await passwordInput.fill('Xx123456');

  const submitButton1 = page.locator('button.btn.btn-git-purple.btn-lg.mt-3.w-100:has-text("تایید")');
  await submitButton1.click();

  // ===== Assertion برای بررسی لاگین =====
const accountLink1 = page.locator('a.nav-link.dropdown-toggle', { hasText: 'حساب کاربری' });
await expect(accountLink1).toBeVisible({ timeout: 10000 });
console.log('✅ "The user has successfully logged in');


 // await page.waitForTimeout(3000);

  // جستجو و انتخاب محصول
  const searchInput = page.locator('input[type="search"]');
  await searchInput.waitFor({ state: 'visible', timeout: 10000 });
  await searchInput.focus();
  await searchInput.click({ force: true });
  await searchInput.fill('توسعه');
  await searchInput.press('Enter');
  //await page.waitForTimeout(3000);

  const firstProductCard = page.locator('.card-body.col-8.col-md-10').first();
  await firstProductCard.waitFor({ state: 'visible', timeout: 30000 });
  await firstProductCard.scrollIntoViewIfNeeded();
  //await page.waitForTimeout(500);
  await firstProductCard.click({force:true});
  //await page.waitForTimeout(5000);



 const addToMyCoursesBtn = page.locator('button.btn.btn-git-purple.mt-3:has-text("افزودن به دوره های من")');
  await addToMyCoursesBtn.waitFor({ state: 'visible', timeout: 10000 });
  // اسکرول به المان
  await addToMyCoursesBtn.scrollIntoViewIfNeeded();
  await addToMyCoursesBtn.click({ force: true });
  //await page.waitForTimeout(2000);

  const addButton = page.locator('#add-to-my-learning-free-modal button:has-text("افزودن به دوره های من")');
  await addButton.waitFor({ state: 'visible', timeout: 10000 });
  await addButton.click({ force: true });
  



  
  //await page.waitForTimeout(10000);

  // باز کردن منوی "حساب کاربری" و رفتن به "دوره های من"
  const accountLink = page.locator('a.nav-link.dropdown-toggle', { hasText: 'حساب کاربری' });
  await accountLink.waitFor({ state: 'visible', timeout: 10000 });
  await accountLink.hover();
  await accountLink.click();

  const accountMenu = page.locator('li.nav-item.dropdown', {
    has: page.locator('a.nav-link', { hasText: 'حساب کاربری' }),
  });
  const dropdownMenu = accountMenu.locator('ul.dropdown-menu');
  const myCourses = dropdownMenu.locator('a.dropdown-item', { hasText: 'دوره های من' });
  await myCourses.waitFor({ state: 'visible', timeout: 10000 });
  await myCourses.click({ force: true });
  await page.waitForTimeout(3000);

  // اسکرین‌شات قبل از حذف
  await page.screenshot({ path: './my-screenshots/before-delete.png', fullPage: true });

  // // Alert listener before deletion

  page.on('dialog', async dialog => {
    console.log('Alert message:', dialog.message());
    await dialog.accept();
  });

  // رفتن به صفحه دوره‌ها و حذف
  await page.goto('https://git.ir/profile/my-courses/?sort=mycourse-last-updated');
 // await page.waitForTimeout(2000);

  const deleteButton = page.locator('button.delete-course-btn[data-id="473224"]');
  await expect(deleteButton).toBeVisible({ timeout: 50000 });
  await deleteButton.click();

  // اسکرین‌شات بعد از حذف
  //await page.waitForTimeout(2000);
  await page.screenshot({ path: './my-screenshots/after-delete.png', fullPage: true });

  // بررسی اینکه محصول حذف شده
await expect(deleteButton).toHaveCount(0, { timeout: 10000 });
console.log('✅ The product has been successfully removed from the cart or is no longer present on the page.');



  // اسکرین‌شات نهایی کل فرآیند
  await page.screenshot({ path: './my-screenshots/sample-added.png', fullPage: true });
console.log('✅ The test has been completed and screenshots have been captured.');

}); 
