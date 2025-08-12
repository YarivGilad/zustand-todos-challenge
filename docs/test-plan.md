## Unit Test Plan — Zustand Todos

### Scope and goals
- **Focus**: Pure unit tests for the Zustand store and React components (`EntryForm`, `TodoItem`, `Footer`, `App`).
- **Goals**: High confidence in business logic (state transitions, filtering), UI behaviors (enable/disable, conditional rendering), and edge cases.

### Test strategy
- **Tools**: Vitest + React Testing Library (RTL) + jsdom (already in `devDependencies`).
- **Setup**: Ensure global setup imports `src/test-setup.ts`.
- **Structure**: Co-locate tests next to files as `*.test.ts(x)` or under `src/__tests__`. Keep small, focused specs.
- **Store seeding/reset**: Before each test, reset via `useStore.setState({ todos: [], currentFilter: "All" })`. Prefer interacting through actions in assertions; use direct seeding for initial conditions when needed.
- **Determinism**: Mock `crypto.randomUUID` (and fallback) when asserting IDs.

### Store tests (`src/state/store.ts`)
1. [ ] addTodo
   - [ ] a) Adds a new todo with provided title, `completed=false`, `show=true`.
   - [ ] b) Generates an ID (mock RNG) and appends to end of list.
   - [ ] c) Edge: prevents empty/whitespace-only titles or trims input (based on decided policy).
2. [ ] toggle
   - [ ] a) Flips `completed` only for the matching `id`; others unchanged.
   - [ ] b) Toggling twice returns to original state.
3. [ ] remove
   - [ ] a) Removes only the todo with matching `id`.
   - [ ] b) Edge: when `id` not found, no removal occurs (surface current `splice(-1)` bug, then fix).
4. [ ] removeCompleted
   - [ ] a) Removes all todos where `completed=true`; leaves active todos intact.
   - [ ] b) No-op when none are completed.
5. [ ] activeCounter
   - [ ] a) Returns count of todos where `completed=false`.
   - [ ] b) Works for empty, mixed, and all-completed lists.
6. [ ] hasCompleted
   - [ ] a) Returns true iff at least one todo is completed.
7. [ ] filterTodos
   - [ ] a) Sets `currentFilter` to selected filter.
   - [ ] b) All → all `show=true`.
   - [ ] c) Active → only `completed=false` show.
   - [ ] d) Completed → only `completed=true` show.
   - [ ] e) Switching filters updates `show` consistently.
   - [ ] f) Edge: invalid filter value handling (ignore vs default to All) is consistent.
8. [ ] immutability/shape
   - [ ] a) State shape remains consistent after actions; no undefined fields introduced.

### Component tests
1. [ ] EntryForm (`src/view/entry-form/entry-form.view.tsx`)
   - [ ] a) Renders input and disabled "add" button by default.
   - [ ] b) Typing non-empty text enables button; clearing text disables.
   - [ ] c) Submitting calls `addTodo` with current input value, clears input, and disables button again.
   - [ ] d) Pressing Enter submits.
   - [ ] e) Edge: prevents adding empty/whitespace-only titles (if policy adopted).

2. [ ] TodoItem (`src/view/todo-item/todo-item.view.tsx`)
   - [ ] a) Renders title and correct icon based on `completed`.
   - [ ] b) Clicking the checkbox region calls `toggle(id)`.
   - [ ] c) Remove icon is visible only on hover; clicking it calls `remove(id)`.
   - [ ] d) Title style reflects `completed` state.

3. [ ] Footer (`src/view/footer/footer.view.tsx`)
   - [ ] a) Not rendered when there are no todos (as controlled by `App`).
   - [ ] b) Shows "X items left" equal to `activeCounter()`.
   - [ ] c) Renders filter buttons (All, Active, Completed); selected button style matches `currentFilter`.
   - [ ] d) Clicking a filter button calls `filterTodos(<filter>)` and updates UI to reflect `show` flags.
   - [ ] e) "Clear Completed" appears only when `hasCompleted()` is true; clicking calls `removeCompleted` and removes completed items.

4. [ ] App (`src/view/app/app.view.tsx`)
   - [ ] a) Always renders header and `EntryForm`.
   - [ ] b) With no todos, hides list and `Footer`.
   - [ ] c) After adding a todo, renders list and `Footer`.
   - [ ] d) Only todos with `show=true` are rendered (verify across filters).

### Test data patterns
- Seed initial todos using `useStore.setState({ todos: [...] })` for component tests where specific completion states are needed.
- Prefer interacting through UI + actions for integration-style assertions within component tests.

### Accessibility checks (lightweight)
- [ ] a) Buttons have accessible names; filter buttons are reachable via role and name.
- [ ] b) Interactive icons in `TodoItem` are clickable via accessible selectors (by title or role).

### Coverage targets
- Aim for: **Store logic ≥ 95%**, **Components ≥ 85%**, overall ≥ 90% lines/branches.

### Risks, decisions, and follow-ups
- Clarify policy for: empty/whitespace-only titles; trimming behavior.
- Fix and test `remove` behavior for non-existent IDs (avoid `splice(-1)`).
- Decide behavior for invalid filter values in `filterTodos`.
- Optionally add a small integration suite around `App` simulating a user flow (add → toggle → filter → clear completed) once unit coverage is stable.


