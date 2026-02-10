import { test, expect } from '@playwright/test';

test.describe('Drag & Drop', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');

    // Create a test task first
    await page.click('button:has-text("New Task")');
    await page.fill('input#title', 'Drag Test Task');
    await page.click('button:has-text("Create Task")');
  });

  test('should move task from Backlog to Todo', async ({ page }) => {
    const todoColumn = page.locator('[data-testid="column-todo"]');

    // Get initial positions
    const backlogBox = await page.locator('[data-testid="column-backlog"]').boundingBox();
    const todoBox = await todoColumn.boundingBox();

    if (!backlogBox || !todoBox) throw new Error('Columns not found');

    // Perform drag and drop
    await page.mouse.move(backlogBox.x + 100, backlogBox.y + 50);
    await page.mouse.down();
    await page.mouse.move(todoBox.x + 100, todoBox.y + 50, { steps: 10 });
    await page.mouse.up();

    // Verify task moved
    await expect(todoColumn.getByText('Drag Test Task')).toBeVisible();
  });

  test('should show visual feedback during drag', async ({ page }) => {
    const taskCard = page.locator('[data-testid*="task-card"]').first();
    const backlogBox = await page.locator('[data-testid="column-backlog"]').boundingBox();

    if (!backlogBox) throw new Error('Backlog column not found');

    await page.mouse.move(backlogBox.x + 100, backlogBox.y + 50);
    await page.mouse.down();

    // Check for dragging state
    await expect(taskCard).toHaveClass(/opacity-50/);

    await page.mouse.up();
  });
});
