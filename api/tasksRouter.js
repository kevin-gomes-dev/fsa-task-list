import { deleteTask, getTask, getTasks, insertTask, updateTask } from "#db/queries/tasksQueries";
import requireBody from "#middleware/requireBody";
import express from "express";
const tasksRouter = express.Router();
export default tasksRouter;

tasksRouter.get("/", async (req, res) =>
  res.status(200).send(await getTasks({ userId: req.user.id })),
);

tasksRouter.post("/", requireBody(["title", "done"]), async (req, res) => {
  const task = {
    title: req.body.title,
    done: req.body.done,
    userId: req.user.id,
  };
  res.status(201).send(await insertTask(task));
});

tasksRouter.param("id", async (req, res, next) => {
  const task = await getTask({ id: req.params.id });
  if (!task) return res.status(404).send("Task not found with id " + req.params.id);
  console.log(task, req.user);
  if (req.user.id !== task.user_id) res.status(403).send("Accessing unowned task");
  req.task = task;
  next();
});

tasksRouter.put("/:id", requireBody(["title", "done"]), async (req, res) => {
  const task = {
    title: req.body.title,
    done: req.body.done,
    userId: req.user.id,
    taskId: req.params.id,
  };
  return res.status(200).send(await updateTask(task));
});

tasksRouter.delete("/:id", async (req, res) =>
  res.status(204).send(await deleteTask({ id: req.params.id, userId: req.user.id })),
);
