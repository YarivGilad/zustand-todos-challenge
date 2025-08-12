import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { devtools } from "zustand/middleware";
import type { Immutable } from "immer";
import type { ITodo, VisabilityFilter } from "@/types";

// Browser-compatible UUID generation
const generateId = (): string => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for older browsers
  return 'xxxx-xxxx-4xxx-yxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};


export type TodosStore = Immutable<{
  todos: ITodo[];
  currentFilter: VisabilityFilter;
  addTodo: (title: string) => void;
  toggle: (id: string) => void;
  remove: (id: string) => void;
  removeCompleted: () => void;
  activeCounter: () => number;
  hasCompleted: () => boolean;
  filterTodos: (mode: VisabilityFilter) => void;
}>;

export const useStore = create<TodosStore>()(
  devtools(
    immer((set, get) => ({
      todos: [],
      currentFilter: "All",
      addTodo: (title: string) => {
        const normalizedTitle = title.trim();
        if (!normalizedTitle) return;
        set((state) => {
          state.todos.push({
            id: generateId(),
            title: normalizedTitle,
            completed: false,
            show: true
          });
        }, false,'addTodo');
      },
      toggle: (id: string) => {
        set((state) => {
          state.todos.forEach((todo: ITodo) => {
            if (todo.id === id) todo.completed = !todo.completed;
          });
        },false,'toggle');
      },
      remove: (id: string) => {
        set((state) => {
          const index = state.todos.findIndex((todo: ITodo) => todo.id === id);
          if (index >= 0) {
            state.todos.splice(index, 1);
          }
        },false,'remove');
      },
      removeCompleted: () => {
        set((state) => {
          state.todos = state.todos.filter(
            (todo: ITodo) => todo.completed === false
          );
        },false,'removeCompleted');
      },
      activeCounter: () => {
        return get().todos.reduce(
          (total: number, todo: ITodo) => (todo.completed ? total : total + 1),
          0
        );
      },
      hasCompleted: () => {
        return get().todos.some((todo: ITodo) => todo.completed === true);
      },
      filterTodos: (visFilter: VisabilityFilter) => {
        set((state) => {
          state.currentFilter = visFilter;
          state.todos.forEach((todo: ITodo) => {
            switch (visFilter) {
              case "All":
                todo.show = true;
                break;
              case "Active":
                todo.show = todo.completed === false;
                break;
              case "Completed":
                todo.show = todo.completed === true;
                break;
            }
          });
        },false,'filterTodos');
      }
    }))
  )
);
