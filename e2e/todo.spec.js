import { test, expect } from '@playwright/test'

test('thêm, hoàn thành rồi lọc một việc', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('Nộp báo cáo')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await page.getByLabel('Tên công việc').fill('Đọc sách')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await page.getByRole('checkbox', { name: 'Nộp báo cáo' }).check()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
  await page.getByRole('button', { name: 'Đã xong', exact: true }).click()
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
  await expect(page.getByText('Đọc sách')).toHaveCount(0)
})

test('tải lại trang vẫn còn dữ liệu', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('Việc còn mãi')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await page.reload()
  await expect(page.getByText('Việc còn mãi')).toBeVisible()
})
