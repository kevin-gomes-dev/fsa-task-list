import db from "#db/client";

export async function getTasks({ userId }) {
  const SQL = `SELECT * FROM tasks WHERE user_id = $1`;
  const { rows: tasks } = await db.query(SQL, [userId]);
  return tasks;
}

// Used for router.param
export async function getTask({ id }) {
  const SQL = `SELECT * FROM tasks WHERE id = $1`;
  const {
    rows: [task],
  } = await db.query(SQL, [id]);
  return task;
}

export async function insertTask({ title, done, userId }) {
  const SQL = `INSERT INTO tasks(title,done,user_id) VALUES($1,$2,$3) RETURNING *`;
  const {
    rows: [task],
  } = await db.query(SQL, [title, done, userId]);
  return task;
}

export async function updateTask({ title, done, taskId, userId }) {
  const SQL = `UPDATE tasks SET title = $1, done = $2 WHERE id = $3 AND user_id = $4 RETURNING *`;
  const {
    rows: [task],
  } = await db.query(SQL, [title, done, taskId, userId]);
  return task;
}

export async function deleteTask({ id, userId }) {
  const SQL = `DELETE FROM tasks WHERE id = $1 AND user_id = $2`;
  await db.query(SQL, [id, userId]);
}
