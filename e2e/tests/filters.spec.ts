import { TODO_ITEMS } from '../fixtures/test-data.js';
import { expect, test } from '../fixtures/todo-fixtures.js';

test.describe('filtering todos', () => {
  test.beforeEach(async ({ todoPage }) => {
    await todoPage.addTodos([...TODO_ITEMS]);
    await todoPage.toggleItem(TODO_ITEMS[0]);
  });

  // TC-009
  test(
    'Active filter shows only incomplete todos',
    { tag: ['@regression'] },
    async ({ todoPage, page }) => {
      await todoPage.filterBy('active');
      await expect(page).toHaveURL(/#\/active/);
      await expect(todoPage.todoItems).toHaveCount(TODO_ITEMS.length - 1);
      await expect(todoPage.titles()).toHaveText([
        TODO_ITEMS[1],
        TODO_ITEMS[2],
      ]);
    },
  );

  // TC-010
  test(
    'Completed filter shows only completed todos',
    { tag: ['@regression'] },
    async ({ todoPage, page }) => {
      await todoPage.filterBy('completed');
      await expect(page).toHaveURL(/#\/completed/);
      await expect(todoPage.todoItems).toHaveCount(1);
      await expect(todoPage.titles()).toHaveText([TODO_ITEMS[0]]);
    },
  );

  // TC-011
  test(
    'All filter shows every todo',
    { tag: ['@regression'] },
    async ({ todoPage }) => {
      await todoPage.filterBy('active');
      await todoPage.filterBy('all');
      await expect(todoPage.todoItems).toHaveCount(TODO_ITEMS.length);
    },
  );

  // TC-012
  test(
    'Clear completed removes only completed todos',
    { tag: ['@regression'] },
    async ({ todoPage }) => {
      await todoPage.clearCompleted();
      await expect(todoPage.todoItems).toHaveCount(TODO_ITEMS.length - 1);
      await expect(todoPage.itemByText(TODO_ITEMS[0])).toHaveCount(0);
    },
  );
});
