import type { Locator, Page } from '@playwright/test';

/**
 * Page Object for the TodoMVC demo app (https://demo.playwright.dev/todomvc).
 * Specs call these methods/locators; they never build raw selectors themselves (TC-* traceability
 * lives in docs/qa-stlc/Test_Cases.md).
 */
export class TodoPage {
  readonly newTodoInput: Locator;
  readonly toggleAllCheckbox: Locator;
  readonly todoItems: Locator;
  readonly todoCount: Locator;
  readonly clearCompletedButton: Locator;
  readonly filterAll: Locator;
  readonly filterActive: Locator;
  readonly filterCompleted: Locator;

  constructor(private readonly page: Page) {
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.toggleAllCheckbox = page.getByLabel('Mark all as complete');
    this.todoItems = page.getByTestId('todo-item');
    this.todoCount = page.getByTestId('todo-count');
    this.clearCompletedButton = page.getByRole('button', {
      name: 'Clear completed',
    });
    this.filterAll = page.getByRole('link', { name: 'All' });
    this.filterActive = page.getByRole('link', { name: 'Active' });
    this.filterCompleted = page.getByRole('link', { name: 'Completed' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/todomvc/');
  }

  async addTodo(text: string): Promise<void> {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press('Enter');
  }

  async addTodos(texts: ReadonlyArray<string>): Promise<void> {
    for (const text of texts) {
      await this.addTodo(text);
    }
  }

  /** The `<li data-testid="todo-item">` whose visible title is exactly `text`. */
  itemByText(text: string): Locator {
    return this.todoItems.filter({
      has: this.page.getByText(text, { exact: true }),
    });
  }

  async toggleItem(text: string): Promise<void> {
    await this.itemByText(text)
      .getByRole('checkbox', { name: 'Toggle Todo' })
      .click();
  }

  async deleteItem(text: string): Promise<void> {
    const item = this.itemByText(text);
    await item.hover();
    await item.getByRole('button', { name: 'Delete' }).click();
  }

  async editItem(oldText: string, newText: string): Promise<void> {
    const item = this.itemByText(oldText);
    await item.getByTestId('todo-title').dblclick();
    const editInput = item.getByRole('textbox', { name: 'Edit' });
    await editInput.fill(newText);
    await editInput.press('Enter');
  }

  /** Opens edit mode, types `typedText`, then cancels with Escape (the item keeps its old text). */
  async editItemAndCancel(oldText: string, typedText: string): Promise<void> {
    const item = this.itemByText(oldText);
    await item.getByTestId('todo-title').dblclick();
    const editInput = item.getByRole('textbox', { name: 'Edit' });
    await editInput.fill(typedText);
    await editInput.press('Escape');
  }

  async filterBy(filter: 'all' | 'active' | 'completed'): Promise<void> {
    const link = {
      all: this.filterAll,
      active: this.filterActive,
      completed: this.filterCompleted,
    }[filter];
    await link.click();
  }

  async clearCompleted(): Promise<void> {
    await this.clearCompletedButton.click();
  }

  async toggleAll(): Promise<void> {
    await this.toggleAllCheckbox.click();
  }

  titles(): Locator {
    return this.todoItems.getByTestId('todo-title');
  }
}
