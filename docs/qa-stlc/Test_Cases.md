# Test Cases — TodoMVC Demo

Traceability: every row maps 1:1 to a `test()` in `e2e/tests/*.spec.ts` carrying the same Test ID as a
comment. Priority: P1 = smoke, P2 = regression, P3 = edge.

| Test ID | Title | Preconditions | Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-001 | Add a single todo | Empty list | Type a todo, press Enter | Item appears in the list; input is cleared | P1 |
| TC-002 | Add multiple todos in order | Empty list | Add 3 todos one after another | All 3 appear, in the order added | P1 |
| TC-003 | Reject empty/whitespace-only todo | Empty list | Type only spaces, press Enter | No item is added | P2 |
| TC-004 | Item counter singular/plural | Empty list | Add 1 todo, then a 2nd | Counter reads "1 item left", then "2 items left" | P2 |
| TC-005 | Complete a single todo | 3 todos added | Check the first todo's toggle | Item gets the `completed` style; counter decrements | P1 |
| TC-006 | Un-complete a completed todo | 3 todos, first completed | Toggle the same item again | `completed` style is removed; counter increments back | P2 |
| TC-007 | Toggle-all marks every todo complete | 3 todos added | Click "Mark all as complete" | Every item is `completed`; counter reads "0 items left" | P2 |
| TC-008 | Toggle-all again clears every todo | All completed | Click toggle-all again | No item is `completed`; counter reflects all active | P2 |
| TC-009 | Active filter shows only incomplete todos | 3 todos, first completed | Click "Active" | Only the 2 incomplete todos are listed; URL has `#/active` | P2 |
| TC-010 | Completed filter shows only completed todos | 3 todos, first completed | Click "Completed" | Only the 1 completed todo is listed; URL has `#/completed` | P2 |
| TC-011 | All filter shows every todo | Filtered to Active | Click "All" | Every todo is listed again | P2 |
| TC-012 | Clear completed removes only completed todos | 3 todos, first completed | Click "Clear completed" | The completed todo is gone; the other 2 remain | P2 |
| TC-013 | Editing a todo and pressing Enter saves it | 1 todo added | Double-click its title, change the text, press Enter | The new text is shown; the old text is gone | P2 |
| TC-014 | Escape while editing discards the change | 1 todo added | Double-click its title, type new text, press Escape | The original text is unchanged | P3 |
| TC-015 | Saving an empty edit deletes the todo | 1 todo added | Double-click its title, clear the text, press Enter | The todo is removed from the list | P3 |
| TC-016 | Deleting a todo removes it | 1 todo added | Hover the item, click its delete (×) button | The todo is removed from the list | P1 |
| TC-017 | Todos persist after reload | 3 todos, first completed | Reload the page | All 3 todos are still listed; completed state is preserved | P2 |
| TC-018 | Footer/toggle-all hidden with no todos | Empty list | Observe the page | The item counter and "mark all complete" control are not visible | P2 |
