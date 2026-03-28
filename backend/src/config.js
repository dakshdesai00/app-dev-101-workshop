const path = require("path");

const defaultCorsOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
];

const corsOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",")
      .map((origin) => origin.trim())
      .filter(Boolean)
  : defaultCorsOrigins;

module.exports = {
  port: process.env.PORT || 5001,
  jwtSecret: process.env.JWT_SECRET || "dev-secret-change-me",
  tokenExpiresIn: process.env.TOKEN_EXPIRES_IN || "7d",
  corsOrigins,
  usersFilePath: path.join(__dirname, "..", "data", "users.json"),
  todosFilePath: path.join(__dirname, "..", "data", "todos.json"),
};
