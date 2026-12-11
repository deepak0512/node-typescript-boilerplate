import { TODO_ITEMS } from '../fixtures/test-data.js';
import { expect, test } from '../fixtures/todo-fixtures.js';

test.describe('editing and deleting todos', () => {
  test.beforeEach(async ({ todoPage }) => {
    await todoPage.addTodo(TODO_ITEMS[0]);
  });

  // TC-013
  test(
    'editing a todo and pressing Enter saves the new text',
    { tag: ['@regression'] },
    async ({ todoPage }) => {
      await todoPage.editItem(TODO_ITEMS[0], 'buy oat milk');
      await expect(todoPage.itemByText('buy oat milk')).toBeVisible();
      await expect(todoPage.itemByText(TODO_ITEMS[0])).toHaveCount(0);
    },
  );

  // TC-014
  test(
    'pressing Escape while editing discards the change',
    { tag: ['@edge'] },
    async ({ todoPage }) => {
      await todoPage.editItemAndCancel(TODO_ITEMS[0], 'should not be saved');
      await expect(todoPage.itemByText(TODO_ITEMS[0])).toBeVisible();
      await expect(todoPage.itemByText('should not be saved')).toHaveCount(0);
    },
  );

  // TC-015
  test(
    'saving an empty edit deletes the todo',
    { tag: ['@edge'] },
    async ({ todoPage }) => {
      await todoPage.editItem(TODO_ITEMS[0], '');
      await expect(todoPage.todoItems).toHaveCount(0);
    },
  );

  // TC-016
  test(
    'deleting a todo removes it from the list',
    { tag: ['@smoke'] },
    async ({ todoPage }) => {
      await todoPage.deleteItem(TODO_ITEMS[0]);
      await expect(todoPage.todoItems).toHaveCount(0);
    },
  );
});
