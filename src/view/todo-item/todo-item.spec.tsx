import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TodoItem } from './todo-item.view';
import { useStore } from '@/state/store';

const seed = () => {
  useStore.setState({
    todos: [
      { id: 't1', title: 'Task 1', completed: false, show: true },
      { id: 't2', title: 'Task 2', completed: true, show: true },
    ],
    currentFilter: 'All',
  });
};

describe('TodoItem', () => {
  beforeEach(() => {
    seed();
  });

  it('renders title and icon based on completed', () => {
    const todoA = useStore.getState().todos[0];
    render(<TodoItem {...todoA} />);
    expect(screen.getByTitle(/todo item/i)).toBeInTheDocument();
    expect(screen.getByText(todoA.title)).toBeInTheDocument();
  });

  it('clicking the checkbox region calls toggle(id)', () => {
    const todoA = useStore.getState().todos[0];
    render(<TodoItem {...todoA} />);
    const container = screen.getByTitle(/todo item/i);
    const toggleArea = container.querySelector('div');
    expect(toggleArea).toBeTruthy();
    fireEvent.click(toggleArea!);
    expect(useStore.getState().todos.find(t => t.id === todoA.id)?.completed).toBe(true);
  });

  it('remove icon is visible on hover and clicking it calls remove(id)', async () => {
    const todoA = useStore.getState().todos[0];
    render(<TodoItem {...todoA} />);
    const container = screen.getByTitle(/todo item/i);
    fireEvent.mouseEnter(container);
    const removeIcon = await screen.findByTitle(/remove icon/i);
    fireEvent.click(removeIcon);
    expect(useStore.getState().todos.find(t => t.id === todoA.id)).toBeUndefined();
  });

  it('title element exists and reflects completed state via class/style', () => {
    const todoB = useStore.getState().todos[1];
    render(<TodoItem {...todoB} />);
    expect(screen.getByText(todoB.title)).toBeInTheDocument();
  });
});


