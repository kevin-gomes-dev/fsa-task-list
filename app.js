import express from "express";
import morgan from "morgan";
import getUserFromToken from "#middleware/getUserFromToken";
import usersRouter from "#api/usersRouter";
import tasksRouter from "#api/tasksRouter";
import requireUser from "#middleware/requireUser";
import requireBody from "#middleware/requireBody";
const app = express();
export default app;

app.use(express.json());
app.use(morgan("dev"));

app.use(getUserFromToken);
app.use("/users", requireBody(["username", "password"]), usersRouter);
app.use("/tasks", requireUser, tasksRouter);

app.use((err, req, res, next) => {
  switch (err.code) {
    // Invalid type
    case "22P02":
      return res.status(400).send(err.message);
    // Unique constraint violation
    case "23505":
    // Foreign key violation
    case "23503":
      return res.status(400).send(err.detail);
    default:
      next(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong.");
});
