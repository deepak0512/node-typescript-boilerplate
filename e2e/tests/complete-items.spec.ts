import { TODO_ITEMS } from '../fixtures/test-data.js';
import { expect, test } from '../fixtures/todo-fixtures.js';

test.describe('completing todos', () => {
  test.beforeEach(async ({ todoPage }) => {
    await todoPage.addTodos([...TODO_ITEMS]);
  });

  // TC-005
  test('completes a single todo', { tag: ['@smoke'] }, async ({ todoPage }) => {
    await todoPage.toggleItem(TODO_ITEMS[0]);
    await expect(todoPage.itemByText(TODO_ITEMS[0])).toHaveClass(/completed/);
    await expect(todoPage.todoCount).toHaveText(
      `${TODO_ITEMS.length - 1} items left`,
    );
  });

  // TC-006
  test(
    'un-completes a completed todo',
    { tag: ['@regression'] },
    async ({ todoPage }) => {
      await todoPage.toggleItem(TODO_ITEMS[0]);
      await todoPage.toggleItem(TODO_ITEMS[0]);
      await expect(todoPage.itemByText(TODO_ITEMS[0])).not.toHaveClass(
        /completed/,
      );
      await expect(todoPage.todoCount).toHaveText(
        `${TODO_ITEMS.length} items left`,
      );
    },
  );

  // TC-007
  test(
    'toggle-all marks every todo complete',
    { tag: ['@regression'] },
    async ({ todoPage }) => {
      await todoPage.toggleAll();
      for (const text of TODO_ITEMS) {
        await expect(todoPage.itemByText(text)).toHaveClass(/completed/);
      }
      await expect(todoPage.todoCount).toHaveText('0 items left');
    },
  );

  // TC-008
  test(
    'toggle-all again clears every todo',
    { tag: ['@regression'] },
    async ({ todoPage }) => {
      await todoPage.toggleAll();
      await todoPage.toggleAll();
      for (const text of TODO_ITEMS) {
        await expect(todoPage.itemByText(text)).not.toHaveClass(/completed/);
      }
      await expect(todoPage.todoCount).toHaveText(
        `${TODO_ITEMS.length} items left`,
      );
    },
  );
});
