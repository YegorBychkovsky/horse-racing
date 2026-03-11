import { test, expect } from '@playwright/test'

test.describe('Horse Racing App', () => {
  test('shows title and horse list on load', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await expect(page.getByRole('heading', { name: /horse racing/i })).toBeVisible({ timeout: 15000 })
    await expect(page.getByText(/Horse List/)).toBeVisible({ timeout: 5000 })
    const rows = page.locator('.horse-list tbody tr')
    await expect(rows).toHaveCount(20)
  })

  test('generate program creates schedule and program panel', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    const generateBtn = page.getByRole('button', { name: /generate program/i })
    await expect(generateBtn).toBeVisible({ timeout: 15000 })
    await generateBtn.click()
    await expect(page.getByText('Program', { exact: true }).first()).toBeVisible({ timeout: 5000 })
    await expect(page.getByRole('heading', { name: '1st Lap - 1200m' })).toBeVisible({ timeout: 5000 })
  })

  test('start race toggles button to Pause and results panel is visible', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await expect(page.getByRole('button', { name: /generate program/i })).toBeVisible({ timeout: 15000 })
    await page.getByRole('button', { name: /generate program/i }).click()
    await expect(page.getByRole('heading', { name: '1st Lap - 1200m' })).toBeVisible({ timeout: 5000 })
    await page.getByRole('button', { name: /^Start$/i }).click()
    await expect(page.getByRole('button', { name: /Pause/i })).toBeVisible({ timeout: 5000 })
    await expect(page.getByText('Results', { exact: true }).first()).toBeVisible({ timeout: 5000 })
  })
})
