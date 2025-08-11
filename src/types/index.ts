export interface ITodo {
  id: string;
  title: string;
  completed: boolean;
  show: boolean;
}

export type VisabilityFilter = "All" | "Active" | "Completed";

export const VISIBILITY_FILTERS = {
  All: "All",
  Active: "Active",
  Completed: "Completed"
} as const;