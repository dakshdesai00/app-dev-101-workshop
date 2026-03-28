// @ts-nocheck
import { createContext, useContext, useEffect, useState } from "react";
import {
  createTodo,
  deleteTodo,
  editTodo,
  getTodos,
  toggleTodoDone,
} from "../api";
import { useAuth } from "./AuthContext";

const TodosContext = createContext(null);


export function TodosProvider({ children }) {
  /*
    Live Coding Template: Lifted todo state
  */
  const { token } = useAuth();
//   const [todos, setTodos] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState("");

  useEffect(() => {
    async function loadTodos() {
      setError("");
      setIsLoading(true);

      try {
        const data = await getTodos(token);
        setTodos(data.todos || []);
      } catch (loadError) {
        setError(loadError.message || "Failed to load todos");
      } finally {
        setIsLoading(false);
      }
    }

    if (!token) {
      setTodos([]);
      setIsLoading(false);
      return;
    }

    loadTodos();
  }, [token]);

  async function addTodo(title) {
    /*
      Live Coding Template: Create
    */
    // setError("");
    // const data = await createTodo(token, title);
    // setTodos((prev) => [data.todo, ...prev]);
    // return data.todo;
  }

  async function toggleTodo(id) {
    /*
      Live Coding Template: Update done flag
    */
    // setError("");
    // const data = await toggleTodoDone(token, id);
    // setTodos((prev) => prev.map((todo) => (todo.id === id ? data.todo : todo)));
    // return data.todo;
  }

  async function updateTodoTitle(id, title) {
    /*
      Live Coding Template: Edit title
    */
    // setError("");
    // const data = await editTodo(token, id, title);
    // setTodos((prev) => prev.map((todo) => (todo.id === id ? data.todo : todo)));
    // return data.todo;
  }

  async function removeTodo(id) {
    /*
      Live Coding Template: Delete
      
    */
    // setError("");
    // await deleteTodo(token, id);
    // setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }


//   const findTodoById = (id) => todos.find((todo) => todo.id === id);

  const value = {
    todos,
    error,
    isLoading,
    setError,
    addTodo,
    toggleTodo,
    removeTodo,
    updateTodoTitle,
    findTodoById,
  };

  return (
    <TodosContext.Provider value={value}>{children}</TodosContext.Provider>
  );
}

export function useTodos() {
  const context = useContext(TodosContext);

  if (!context) {
    throw new Error("useTodos must be used within TodosProvider");
  }

  return context;
}
