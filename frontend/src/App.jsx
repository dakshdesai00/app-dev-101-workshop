import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./contexts/AuthContext";
import EditTodoPage from "./pages/EditTodoPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import TodosLayoutPage from "./pages/TodosLayoutPage";
import TodosPage from "./pages/TodosPage";

// Class TODO:
// DO NAVIGATION HERE
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* <Routes>
          <Route path="/" element={<Navigate to="/todos" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/todos"
            element={
              <ProtectedRoute>
                <TodosLayoutPage />
              </ProtectedRoute>
            }
          >
            <Route index element={<TodosPage />} />
            <Route path=":id/edit" element={<EditTodoPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes> */}
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
