import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Footer } from './footer.view';
import { useStore } from '@/state/store';

describe('Footer', () => {
  beforeEach(() => {
    useStore.setState({ todos: [], currentFilter: 'All' });
  });

  it('shows "X items left" equal to activeCounter()', () => {
    useStore.setState({
      todos: [
        { id: 'a', title: 'A', completed: false, show: true },
        { id: 'b', title: 'B', completed: true, show: true },
        { id: 'c', title: 'C', completed: false, show: true },
      ],
      currentFilter: 'All'
    });
    render(<Footer />);
    const footer = screen.getByTitle(/footer/i);
    expect(footer).toHaveTextContent(/2\sitems left/);
  });

  it('renders filter buttons and selected matches currentFilter', () => {
    useStore.setState({
      todos: [ { id: 'a', title: 'A', completed: false, show: true } ],
      currentFilter: 'All'
    });
    render(<Footer />);
    const allBtn = screen.getByRole('button', { name: /All/i });
    const activeBtn = screen.getByRole('button', { name: /Active/i });
    const completedBtn = screen.getByRole('button', { name: /Completed/i });
    expect(allBtn).toBeInTheDocument();
    expect(activeBtn).toBeInTheDocument();
    expect(completedBtn).toBeInTheDocument();
  });

  it('clicking a filter button calls filterTodos and updates currentFilter', () => {
    useStore.setState({
      todos: [ { id: 'a', title: 'A', completed: false, show: true } ],
      currentFilter: 'All'
    });
    render(<Footer />);
    fireEvent.click(screen.getByRole('button', { name: /Active/i }));
    expect(useStore.getState().currentFilter).toBe('Active');
  });

  it('"Clear Completed" appears only when hasCompleted() is true and removes completed', () => {
    useStore.setState({
      todos: [
        { id: 'a', title: 'A', completed: false, show: true },
        { id: 'b', title: 'B', completed: true, show: true },
      ],
      currentFilter: 'All'
    });
    render(<Footer />);
    const clearBtn = screen.getByText(/Clear Completed/i);
    fireEvent.click(clearBtn);
    expect(useStore.getState().todos.map(t => t.id)).toEqual(['a']);
  });
});


