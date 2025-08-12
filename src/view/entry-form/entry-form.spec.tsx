import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { EntryForm } from './entry-form.view';
import { useStore } from '@/state/store';

describe('EntryForm', () => {
  beforeEach(() => {
    useStore.setState({ todos: [], currentFilter: 'All' });
  });

  it('renders input and disabled add button by default', () => {
    render(<EntryForm />);
    const input = screen.getByPlaceholderText(/your next task/i) as HTMLInputElement;
    const addButton = screen.getByRole('button', { name: /add/i });
    expect(input.value).toBe('');
    expect(addButton).toBeDisabled();
  });

  it('typing non-empty text enables button; clearing disables it', () => {
    render(<EntryForm />);
    const input = screen.getByPlaceholderText(/your next task/i) as HTMLInputElement;
    const addButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(input, { target: { value: 'Task A' } });
    expect(addButton).not.toBeDisabled();

    fireEvent.change(input, { target: { value: '' } });
    expect(addButton).toBeDisabled();
  });

  it('submitting calls addTodo, clears input, and disables button', () => {
    render(<EntryForm />);
    const input = screen.getByPlaceholderText(/your next task/i) as HTMLInputElement;
    const addButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(input, { target: { value: 'Task B' } });
    fireEvent.click(addButton);

    const state = useStore.getState();
    expect(state.todos).toHaveLength(1);
    expect(state.todos[0].title).toBe('Task B');
    expect(input.value).toBe('');
    expect(addButton).toBeDisabled();
  });

  it('pressing Enter submits', () => {
    render(<EntryForm />);
    const input = screen.getByPlaceholderText(/your next task/i) as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'Task C' } });
    fireEvent.submit(input.closest('form') as HTMLFormElement);

    expect(useStore.getState().todos.map(t => t.title)).toContain('Task C');
  });

  it('whitespace-only input does not add a todo (store guards)', () => {
    render(<EntryForm />);
    const input = screen.getByPlaceholderText(/your next task/i) as HTMLInputElement;
    const addButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(input, { target: { value: '   ' } });
    // Button may be enabled by component logic, but store will ignore
    fireEvent.click(addButton);
    expect(useStore.getState().todos).toHaveLength(0);
  });
});


