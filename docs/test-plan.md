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
1. [x] addTodo
   - [x] a) Adds a new todo with provided title, `completed=false`, `show=true`.
   - [x] b) Generates an ID (mock RNG) and appends to end of list.
   - [x] c) Edge: prevents empty/whitespace-only titles or trims input (based on decided policy).
2. [x] toggle
   - [x] a) Flips `completed` only for the matching `id`; others unchanged.
   - [x] b) Toggling twice returns to original state.
3. [x] remove
   - [x] a) Removes only the todo with matching `id`.
   - [x] b) Edge: when `id` not found, no removal occurs (surface current `splice(-1)` bug, then fix).
4. [x] removeCompleted
   - [x] a) Removes all todos where `completed=true`; leaves active todos intact.
   - [x] b) No-op when none are completed.
5. [x] activeCounter
   - [x] a) Returns count of todos where `completed=false`.
   - [x] b) Works for empty, mixed, and all-completed lists.
6. [x] hasCompleted
   - [x] a) Returns true iff at least one todo is completed.
7. [x] filterTodos
   - [x] a) Sets `currentFilter` to selected filter.
   - [x] b) All → all `show=true`.
   - [x] c) Active → only `completed=false` show.
   - [x] d) Completed → only `completed=true` show.
   - [x] e) Switching filters updates `show` consistently.
   - [x] f) Edge: invalid filter value handling (ignore vs default to All) is consistent.
8. [x] immutability/shape
   - [x] a) State shape remains consistent after actions; no undefined fields introduced.

### Component tests
1. [x] EntryForm (`src/view/entry-form/entry-form.view.tsx`)
   - [x] a) Renders input and disabled "add" button by default.
   - [x] b) Typing non-empty text enables button; clearing text disables.
   - [x] c) Submitting calls `addTodo` with current input value, clears input, and disables button again. (Fixed component to reset disabled state)
   - [x] d) Pressing Enter submits.
   - [x] e) Edge: prevents adding empty/whitespace-only titles (if policy adopted).

2. [x] TodoItem (`src/view/todo-item/todo-item.view.tsx`)
   - [x] a) Renders title and correct icon based on `completed`.
   - [x] b) Clicking the checkbox region calls `toggle(id)`.
   - [x] c) Remove icon is visible only on hover; clicking it calls `remove(id)`.
   - [x] d) Title style reflects `completed` state.

3. [x] Footer (`src/view/footer/footer.view.tsx`)
   - [x] a) Not rendered when there are no todos (as controlled by `App`).
   - [x] b) Shows "X items left" equal to `activeCounter()`.
   - [x] c) Renders filter buttons (All, Active, Completed); selected button style matches `currentFilter`.
   - [x] d) Clicking a filter button calls `filterTodos(<filter>)` and updates UI to reflect `show` flags.
   - [x] e) "Clear Completed" appears only when `hasCompleted()` is true; clicking calls `removeCompleted` and removes completed items.

4. [x] App (`src/view/app/app.view.tsx`)
   - [x] a) Always renders header and `EntryForm`.
   - [x] b) With no todos, hides list and `Footer`.
   - [x] c) After adding a todo, renders list and `Footer`.
   - [x] d) Only todos with `show=true` are rendered (verify across filters).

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


