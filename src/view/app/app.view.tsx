import { Container, ListBox } from "./app.styles";
import { Footer } from "@/view/footer/footer.view";
import { EntryForm } from "@/view/entry-form/entry-form.view";
import { TodoItem } from "@/view/todo-item/todo-item.view";
import { useStore } from "@/state/store";

export function App() {
  const { todos } = useStore();

  return (
    <Container>
      <h1>Todo App</h1>
      <ListBox>
        <EntryForm />
        {todos.length > 0 && (
          <>
            <ul>
              {todos.map((todo) => {
                return todo.show && <TodoItem key={todo.id} {...todo} />;
              })}
            </ul>
            <Footer />
          </>
        )}
      </ListBox>
    </Container>
  );
};
