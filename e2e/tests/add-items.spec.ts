import { TODO_ITEMS } from '../fixtures/test-data.js';
import { expect, test } from '../fixtures/todo-fixtures.js';

test.describe('adding todos', () => {
  // TC-001
  test('adds a single todo', { tag: ['@smoke'] }, async ({ todoPage }) => {
    await todoPage.addTodo(TODO_ITEMS[0]);
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.titles()).toHaveText([TODO_ITEMS[0]]);
    await expect(todoPage.newTodoInput).toBeEmpty();
  });

  // TC-002
  test(
    'adds multiple todos in order',
    { tag: ['@smoke'] },
    async ({ todoPage }) => {
      await todoPage.addTodos([...TODO_ITEMS]);
      await expect(todoPage.todoItems).toHaveCount(TODO_ITEMS.length);
      await expect(todoPage.titles()).toHaveText([...TODO_ITEMS]);
    },
  );

  // TC-003
  test(
    'does not add an empty or whitespace-only todo',
    { tag: ['@regression'] },
    async ({ todoPage }) => {
      await todoPage.addTodo('   ');
      await expect(todoPage.todoItems).toHaveCount(0);
    },
  );

  // TC-004
  test(
    'item counter uses singular/plural correctly',
    { tag: ['@regression'] },
    async ({ todoPage }) => {
      await todoPage.addTodo(TODO_ITEMS[0]);
      await expect(todoPage.todoCount).toHaveText('1 item left');
      await todoPage.addTodo(TODO_ITEMS[1]);
      await expect(todoPage.todoCount).toHaveText('2 items left');
    },
  );

  // TC-018
  test(
    'footer and main section are hidden with no todos',
    { tag: ['@regression'] },
    async ({ todoPage }) => {
      await expect(todoPage.todoCount).toBeHidden();
      await expect(todoPage.toggleAllCheckbox).toBeHidden();
    },
  );
});
