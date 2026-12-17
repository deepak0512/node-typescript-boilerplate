import { TODO_ITEMS } from '../fixtures/test-data.js';
import { expect, test } from '../fixtures/todo-fixtures.js';

test.describe('persistence', () => {
  // TC-017
  test(
    'todos survive a page reload',
    { tag: ['@regression'] },
    async ({ todoPage, page }) => {
      await todoPage.addTodos([...TODO_ITEMS]);
      await todoPage.toggleItem(TODO_ITEMS[0]);
      await page.reload();
      await expect(todoPage.todoItems).toHaveCount(TODO_ITEMS.length);
      await expect(todoPage.itemByText(TODO_ITEMS[0])).toHaveClass(/completed/);
    },
  );
});
