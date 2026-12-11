import { test as base } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage.js';

export interface TodoFixtures {
  readonly todoPage: TodoPage;
}

/** Provides a `todoPage` already navigated to a clean TodoMVC instance (new browser context per test). */
export const test = base.extend<TodoFixtures>({
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await use(todoPage);
  },
});

export { expect } from '@playwright/test';
