import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { useStore } from './store';

describe('Store: addTodo', () => {
  beforeEach(() => {
    // Reset store state
    useStore.setState({ todos: [], currentFilter: 'All' });

    // Ensure crypto.randomUUID is mocked deterministically
    const currentCrypto: any = (globalThis as any).crypto ?? {};
    if (typeof currentCrypto.randomUUID !== 'function') {
      (globalThis as any).crypto = { ...currentCrypto, randomUUID: vi.fn() };
    }
    vi.spyOn((globalThis as any).crypto, 'randomUUID').mockReturnValue('mock-id-1');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('adds a new todo with provided title, completed=false, show=true', () => {
    const { addTodo } = useStore.getState();
    addTodo('First task');

    const { todos } = useStore.getState();
    expect(todos).toHaveLength(1);
    const last = todos[todos.length - 1];
    expect(last).toMatchObject({
      id: 'mock-id-1',
      title: 'First task',
      completed: false,
      show: true,
    });
  });

  it('generates an ID via crypto.randomUUID and appends the todo to the end', () => {
    // Seed with one initial todo
    useStore.setState({
      todos: [
        { id: 'seed-id', title: 'Seed', completed: false, show: true },
      ],
      currentFilter: 'All',
    });

    const { addTodo } = useStore.getState();
    addTodo('Second task');

    const { todos } = useStore.getState();
    expect(todos.map(t => t.id)).toEqual(['seed-id', 'mock-id-1']);
    const last = todos[todos.length - 1];
    expect(last.title).toBe('Second task');
  });

  it('trims title and prevents adding empty/whitespace-only titles', () => {
    const { addTodo } = useStore.getState();

    addTodo('   ');
    expect(useStore.getState().todos).toHaveLength(0);

    addTodo('   padded title   ');
    const { todos } = useStore.getState();
    expect(todos).toHaveLength(1);
    expect(todos[0].title).toBe('padded title');
  });
});

describe('Store: toggle', () => {
  beforeEach(() => {
    useStore.setState({
      todos: [
        { id: 't1', title: 'Task 1', completed: false, show: true },
        { id: 't2', title: 'Task 2', completed: false, show: true },
      ],
      currentFilter: 'All',
    });
  });

  it('flips completed only for the matching id; others unchanged', () => {
    const { toggle } = useStore.getState();
    toggle('t2');

    const { todos } = useStore.getState();
    const t1 = todos.find(t => t.id === 't1');
    const t2 = todos.find(t => t.id === 't2');
    expect(t1?.completed).toBe(false);
    expect(t2?.completed).toBe(true);
  });

  it('toggling twice returns to original state', () => {
    const { toggle } = useStore.getState();
    toggle('t1');
    toggle('t1');

    const t1 = useStore.getState().todos.find(t => t.id === 't1');
    expect(t1?.completed).toBe(false);
  });
});

describe('Store: remove', () => {
  beforeEach(() => {
    useStore.setState({
      todos: [
        { id: 't1', title: 'Task 1', completed: false, show: true },
        { id: 't2', title: 'Task 2', completed: true, show: true },
      ],
      currentFilter: 'All',
    });
  });

  it('removes only the todo with matching id', () => {
    const { remove } = useStore.getState();
    remove('t1');

    const { todos } = useStore.getState();
    expect(todos).toHaveLength(1);
    expect(todos[0].id).toBe('t2');
  });

  it('when id not found, does not remove any todo (no-op)', () => {
    const { remove } = useStore.getState();
    remove('missing');

    const { todos } = useStore.getState();
    expect(todos).toHaveLength(2);
    expect(todos.map(t => t.id)).toEqual(['t1', 't2']);
  });
});

describe('Store: removeCompleted', () => {
  it('removes all completed todos; leaves active todos intact', () => {
    useStore.setState({
      todos: [
        { id: 'a', title: 'A', completed: true, show: true },
        { id: 'b', title: 'B', completed: false, show: true },
        { id: 'c', title: 'C', completed: true, show: true },
      ],
      currentFilter: 'All',
    });

    const { removeCompleted } = useStore.getState();
    removeCompleted();

    const { todos } = useStore.getState();
    expect(todos).toHaveLength(1);
    expect(todos[0]).toMatchObject({ id: 'b', completed: false });
  });

  it('is a no-op when there are no completed todos', () => {
    useStore.setState({
      todos: [
        { id: 'x', title: 'X', completed: false, show: true },
        { id: 'y', title: 'Y', completed: false, show: true },
      ],
      currentFilter: 'All',
    });

    const { removeCompleted } = useStore.getState();
    removeCompleted();

    const { todos } = useStore.getState();
    expect(todos).toHaveLength(2);
    expect(todos.every(t => t.completed === false)).toBe(true);
  });
});


