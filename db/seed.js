import db from "#db/client";

import { insertTask } from "#db/queries/tasksQueries";
import { insertUser } from "#db/queries/usersQueries";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const userCount = 1;
  for (let i = 0; i < userCount; i++) {
    const user = await insertUser({ username: i > 0 ? "user" + i : "user", password: "a" });
    for (let j = 0; j < 3; j++) {
      const task = await insertTask({
        title: `task${j}_${i}`,
        done: Math.random() > 0.5 ? true : false,
        userId: user.id,
      });
    }
  }
}
