// @ts-nocheck
import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useTodos } from "../contexts/TodosContext";

export default function EditTodoPage() {
  /*
    Live Coding Template: Edit page state
  */
  //   const { id } = useParams();
  const navigate = useNavigate();
  const { findTodoById, updateTodoTitle, error, setError, isLoading } =
    useTodos();
  //   const todo = findTodoById(id);
  //   const [title, setTitle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
    }
  }, [todo]);

  async function handleSubmit(event) {
    /*
      Live Coding Template: Edit submit
      
    */
    // event.preventDefault();
    // if (!title.trim()) {
    //   setError("Todo title is required");
    //   return;
    // }
    // setIsSubmitting(true);
    // try {
    //   await updateTodoTitle(id, title);
    //   navigate("/todos", { replace: true });
    // } catch (submitError) {
    //   setError(submitError.message || "Failed to edit todo");
    // } finally {
    //   setIsSubmitting(false);
    // }
  }

  if (!isLoading && !todo) {
    return <Navigate to="/todos" replace />;
  }

  return (
    <main className="shell">
      <section className="card auth-card">
        <h1>Edit task</h1>
        <p className="subtitle">Update the task title and save changes.</p>

        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Task title
            <input
              type="text"
              value={title}
              //   onChange={(event) => setTitle(event.target.value)}
              required
            />
          </label>

          {error ? <p className="error-text">{error}</p> : null}

          <div className="action-row">
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save"}
            </button>
            <Link to="/todos" className="text-link-btn">
              Cancel
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
