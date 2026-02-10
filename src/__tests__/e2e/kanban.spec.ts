import { test, expect } from '@playwright/test';

test.describe('Kanban Board', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display all columns', async ({ page }) => {
    await expect(page.getByText('Backlog')).toBeVisible();
    await expect(page.getByText('To Do')).toBeVisible();
    await expect(page.getByText('In Progress')).toBeVisible();
    await expect(page.getByText('Done')).toBeVisible();
  });

  test('should open new task form', async ({ page }) => {
    await page.click('button:has-text("New Task")');
    await expect(page.getByText('Create New Task')).toBeVisible();
  });

  test('should create a new task', async ({ page }) => {
    await page.click('button:has-text("New Task")');
    await page.fill('input#title', 'Test Task from E2E');
    await page.click('button:has-text("Create Task")');

    // Task should appear in backlog
    const backlogColumn = page.locator('div').filter({ hasText: 'Backlog' }).first();
    await expect(backlogColumn.getByText('Test Task from E2E')).toBeVisible();
  });

  test('should show keyboard shortcuts panel', async ({ page }) => {
    const shortcutsButton = page.locator('button').filter({ hasText: /keyboard/i }).first();
    await shortcutsButton.click();

    await expect(page.getByText('Keyboard Shortcuts')).toBeVisible();
    await expect(page.getByText('New Task')).toBeVisible();
    await expect(page.getByText('⌘N')).toBeVisible();
  });
});
