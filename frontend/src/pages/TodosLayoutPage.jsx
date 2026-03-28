import { Outlet } from "react-router-dom";
import { TodosProvider } from "../contexts/TodosContext";

// Class TODO:
// Wrap nested todo routes in a shared provider to keep one source of truth.
export default function TodosLayoutPage() {
  return (
    <TodosProvider>
      <Outlet />
    </TodosProvider>
  );
}
