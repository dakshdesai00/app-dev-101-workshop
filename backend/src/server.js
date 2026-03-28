// @ts-nocheck
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const {
  port,
  jwtSecret,
  tokenExpiresIn,
  corsOrigins,
  usersFilePath,
  todosFilePath,
} = require("./config");
const { readJsonArray, writeJsonArray } = require("./storage");
const authMiddleware = require("./authMiddleware");

const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || corsOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Not allowed by CORS"));
    },
  }),
);
app.use(express.json());

function signToken(user) {
  return jwt.sign(
    {
      userId: user.id,
      email: user.email,
      name: user.name,
    },
    jwtSecret,
    { expiresIn: tokenExpiresIn },
  );
}

function sanitizeUser(user) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
  };
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, email and password are required" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const users = await readJsonArray(usersFilePath);
    const existingUser = users.find((u) => u.email === normalizedEmail);

    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = {
      id: crypto.randomUUID(),
      name: String(name).trim(),
      email: normalizedEmail,
      passwordHash,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    await writeJsonArray(usersFilePath, users);

    const token = signToken(newUser);
    return res.status(201).json({ token, user: sanitizeUser(newUser) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to register user" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const users = await readJsonArray(usersFilePath);
    const user = users.find((u) => u.email === normalizedEmail);

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = signToken(user);
    return res.json({ token, user: sanitizeUser(user) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to login" });
  }
});

app.get("/api/auth/me", authMiddleware, async (req, res) => {
  try {
    const users = await readJsonArray(usersFilePath);
    const user = users.find((u) => u.id === req.user.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ user: sanitizeUser(user) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to get user profile" });
  }
});

app.get("/api/todos", authMiddleware, async (req, res) => {
  try {
    const todos = await readJsonArray(todosFilePath);
    const userTodos = todos
      .filter((todo) => todo.userId === req.user.userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return res.json({ todos: userTodos });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch todos" });
  }
});

app.post("/api/todos", authMiddleware, async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !String(title).trim()) {
      return res.status(400).json({ message: "Todo title is required" });
    }

    const todos = await readJsonArray(todosFilePath);

    const newTodo = {
      id: crypto.randomUUID(),
      userId: req.user.userId,
      title: String(title).trim(),
      done: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    todos.push(newTodo);
    await writeJsonArray(todosFilePath, todos);

    return res.status(201).json({ todo: newTodo });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create todo" });
  }
});

app.patch("/api/todos/:id/done", authMiddleware, async (req, res) => {
  try {
    const todoId = req.params.id;
    const todos = await readJsonArray(todosFilePath);

    const index = todos.findIndex(
      (todo) => todo.id === todoId && todo.userId === req.user.userId,
    );

    if (index === -1) {
      return res.status(404).json({ message: "Todo not found" });
    }

    todos[index] = {
      ...todos[index],
      done: !todos[index].done,
      updatedAt: new Date().toISOString(),
    };

    await writeJsonArray(todosFilePath, todos);

    return res.json({ todo: todos[index] });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update todo" });
  }
});

app.patch("/api/todos/:id", authMiddleware, async (req, res) => {
  try {
    const todoId = req.params.id;
    const { title } = req.body;

    if (!title || !String(title).trim()) {
      return res.status(400).json({ message: "Todo title is required" });
    }

    const todos = await readJsonArray(todosFilePath);
    const index = todos.findIndex(
      (todo) => todo.id === todoId && todo.userId === req.user.userId,
    );

    if (index === -1) {
      return res.status(404).json({ message: "Todo not found" });
    }

    todos[index] = {
      ...todos[index],
      title: String(title).trim(),
      updatedAt: new Date().toISOString(),
    };

    await writeJsonArray(todosFilePath, todos);
    return res.json({ todo: todos[index] });
  } catch (error) {
    return res.status(500).json({ message: "Failed to edit todo" });
  }
});

app.delete("/api/todos/:id", authMiddleware, async (req, res) => {
  try {
    const todoId = req.params.id;
    const todos = await readJsonArray(todosFilePath);
    const todo = todos.find(
      (item) => item.id === todoId && item.userId === req.user.userId,
    );

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    const updatedTodos = todos.filter((item) => item.id !== todoId);
    await writeJsonArray(todosFilePath, updatedTodos);

    return res.json({ message: "Todo deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete todo" });
  }
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend running on http://localhost:${port}`);
});
