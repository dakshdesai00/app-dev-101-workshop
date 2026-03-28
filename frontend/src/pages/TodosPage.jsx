// @ts-nocheck
import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useTodos } from "../contexts/TodosContext";

export default function TodosPage() {
  // Live Coding Template: Shared state from context
  // const { todos, error, isLoading, addTodo, toggleTodo, removeTodo, setError } = useTodos();
  // const [newTitle, setNewTitle] = useState("");

  const { user, logout } = useAuth();

  // Class TODO: derive UI-only state from shared todo state.
  const counts = useMemo(() => {
    const done = todos.filter((todo) => todo.done).length;
    return {
      total: todos.length,
      done,
      pending: todos.length - done,
    };
  }, [todos]);

  async function handleCreate(event) {
    /*
      Live Coding Template: Create todo
    */
    // event.preventDefault();
    // if (!newTitle.trim()) {
    //   return;
    // }
    // setError("");
    // try {
    //   await addTodo(newTitle);
    //   setNewTitle("");
    // } catch (createError) {
    //   setError(createError.message || "Failed to create todo");
    // }
  }

  async function handleToggle(id) {
    /*
      Live Coding Template: Toggle done/undo

    */
    // setError("");
    // try {
    //   await toggleTodo(id);
    // } catch (toggleError) {
    //   setError(toggleError.message || "Failed to update todo");
    // }
  }

  async function handleDelete(id) {
    /*
      Live Coding Template: Delete todo

    */
    // setError("");

    // try {
    //   await removeTodo(id);
    // } catch (deleteError) {
    //   setError(deleteError.message || "Failed to delete todo");
    // }
  }

  return (
    <main className="shell">
      <section className="card todo-card">
        {/* <header className="todo-header">
          <div>
            <h1>{user?.name}'s Todos</h1>
            <p className="subtitle">Keep moving one task at a time.</p>
          </div>
          <button type="button" className="ghost" onClick={logout}>
            Logout
          </button>
        </header> */}

        <div className="stats-row">
          {/* <span>Total: {counts.total}</span>
          <span>Done: {counts.done}</span>
          <span>Pending: {counts.pending}</span> */}
        </div>

        <form onSubmit={handleCreate} className="new-todo-form">
          {/* <input
            type="text"
            value={newTitle}
            onChange={(event) => setNewTitle(event.target.value)}
            placeholder="Add a new task"
            required
          />
          <button type="submit">Add</button> */}
        </form>

        {error ? <p className="error-text">{error}</p> : null}

        {isLoading ? <p>Loading todos...</p> : null}

        {!isLoading && todos.length === 0 ? (
          <p>No todos yet. Add your first task.</p>
        ) : null}

        <ul className="todo-list">
          {/* {todos.map((todo) => (
            <li
              key={todo.id}
              className={todo.done ? "todo-item done" : "todo-item"}
            >
              <button
                type="button"
                className="text-btn"
                onClick={() => handleToggle(todo.id)}
              >
                {todo.done ? "Undo" : "Done"}
              </button>

              <p>{todo.title}</p>

              <div className="row-actions">
                <Link to={`/todos/${todo.id}/edit`} className="text-link-btn">
                  Edit
                </Link>

                <button
                  type="button"
                  className="danger"
                  onClick={() => handleDelete(todo.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))} */}
        </ul>
      </section>
    </main>
  );
}
