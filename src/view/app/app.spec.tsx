import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { App } from './app.view';
import { useStore } from '@/state/store';

describe('App', () => {
  beforeEach(() => {
    useStore.setState({ todos: [], currentFilter: 'All' });
  });

  it('always renders header and EntryForm; hides list and Footer when no todos', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /todo app/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/your next task/i)).toBeInTheDocument();
    // No list items or footer when empty
    expect(screen.queryByTitle(/footer/i)).not.toBeInTheDocument();
  });

  it('after adding a todo, renders list and Footer', () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/your next task/i) as HTMLInputElement;
    const addButton = screen.getByRole('button', { name: /add/i });
    fireEvent.change(input, { target: { value: 'New Task' } });
    fireEvent.click(addButton);

    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getByTitle(/footer/i)).toBeInTheDocument();
  });

  it('only todos with show=true are rendered and filters affect visibility', () => {
    useStore.setState({
      todos: [
        { id: 'a', title: 'A', completed: false, show: true },
        { id: 'b', title: 'B', completed: true, show: true },
      ],
      currentFilter: 'All',
    });
    render(<App />);

    // Both visible in All
    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();

    // Filter to Active: B should be hidden
    const activeBtn = screen.getByRole('button', { name: /Active/i });
    fireEvent.click(activeBtn);
    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.queryByText('B')).not.toBeInTheDocument();

    // Filter to Completed: A hidden, B visible
    const completedBtn = screen.getByRole('button', { name: /Completed/i });
    fireEvent.click(completedBtn);
    expect(screen.queryByText('A')).not.toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();
  });
});


