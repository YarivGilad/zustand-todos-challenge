import { Box, Button, LinkButton } from "./footer.styles";
import { useStore } from "@/state/store";
import { VISIBILITY_FILTERS } from "@/types";
import type { VisabilityFilter } from "@/types";
import { HBox } from "@/styles/containers-styled";

export function Footer() {
  const {
    activeCounter,
    currentFilter,
    filterTodos,
    hasCompleted,
    removeCompleted
  } = useStore();

  const todosExist = useStore.getState().todos.length > 0;

  return (
    <Box title="footer">
      { activeCounter() } items left
      { todosExist &&
        <HBox title="controls">
          {Object.keys(VISIBILITY_FILTERS).map((visFilter) => (
            <Button key={visFilter}
                    onClick={()=> filterTodos(visFilter as VisabilityFilter)}
                    selected={currentFilter === visFilter}>
              {visFilter}
            </Button>
          ))}
          {hasCompleted() && <LinkButton onClick={removeCompleted}>Clear Completed</LinkButton>}
        </HBox> }
    </Box>
  );
};

export default Footer;
