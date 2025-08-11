# React Testing Workshop - Zustand Todos Challenge

## Project Overview

This is a modern Todo application built with React 19, TypeScript, and Zustand for state management. The app features a clean, functional interface that allows users to:

- ✅ Add new todos
- ✅ Mark todos as complete/incomplete  
- ✅ Filter todos by status (All, Active, Completed)
- ✅ Remove individual todos
- ✅ Clear all completed todos
- ✅ View active todo count

**Tech Stack:**
- **React 19** with TypeScript
- **Zustand** for state management (with Immer for immutable updates)
- **Styled Components** for styling
- **Vite** for build tooling
- **Vitest** + **React Testing Library** for testing

## Workshop Challenge 🎯

Your mission is to write comprehensive unit tests for this Todo application. The existing test files have been removed, and it's your job to implement them from scratch.

### Before You Start - Think Like a Tester! 🤔

For each component, ask yourself:
1. **What is this component's responsibility?**
2. **What user interactions does it handle?**
3. **What different states can it be in?**
4. **What edge cases might break it?**
5. **How does it integrate with the Zustand store?**

### Components to Test

#### 1. **EntryForm Component** (`src/view/entry-form/`)
**What it does:** Allows users to add new todos

**Think about testing:**
- Form submission with valid input
- Button disabled/enabled states based on input
- Input validation and clearing after submission
- Integration with Zustand store's `addTodo` action

#### 2. **TodoItem Component** (`src/view/todo-item/`)
**What it does:** Displays individual todo items with interactive controls

**Think about testing:**
- Rendering todo title and completion status
- Toggle completion functionality
- Hover state showing/hiding remove button
- Remove todo functionality
- Visual states (completed vs active todos)

#### 3. **Footer Component** (`src/view/footer/`)
**What it does:** Shows todo count, filter controls, and clear completed button

**Think about testing:**
- Active todo count display
- Filter button interactions (All, Active, Completed)
- Current filter highlighting
- "Clear Completed" button visibility and functionality
- Conditional rendering based on todo existence

#### 4. **App Component** (`src/view/app/`)
**What it does:** Main container that orchestrates all components

**Think about testing:**
- Rendering child components conditionally
- Todo list rendering and filtering
- Integration between all components

#### 5. **Zustand Store** (`src/state/store.ts`)
**What it does:** Manages application state and business logic

**Think about testing:**
- `addTodo`: Creates todos with proper structure
- `toggle`: Changes completion status correctly
- `remove`: Removes specific todos
- `removeCompleted`: Clears only completed todos
- `filterTodos`: Updates visibility and current filter
- `activeCounter`: Counts uncompleted todos accurately
- `hasCompleted`: Detects presence of completed todos

### Testing Strategy Tips 💡

1. **Start Simple:** Begin with basic rendering tests
2. **User-Centric:** Test user interactions, not implementation details
3. **State Integration:** Test how components work with Zustand store
4. **Edge Cases:** Empty states, boundary conditions, error scenarios
5. **Accessibility:** Test screen reader compatibility and keyboard navigation

### Getting Started

```bash
# Install dependencies
npm install

# Run the app
npm run dev

# Run tests (initially will pass with no tests)
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run tests with UI
npm run test:ui
```

### Success Criteria ✅

Your tests should:
- [ ] Cover all major user interactions
- [ ] Test integration with Zustand store
- [ ] Handle edge cases and error states
- [ ] Maintain good test isolation
- [ ] Use meaningful test descriptions
- [ ] Achieve high code coverage
- [ ] Run fast and reliably


**Remember:** Good tests serve as documentation for how your components should behave.    
Think about what would break user workflows and protect against those scenarios!

Happy Testing! 🧪
