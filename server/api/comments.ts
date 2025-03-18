import { db } from "~/server/utils/db";

export default defineEventHandler(async () => {
  const query = `SELECT * FROM comments`;
  const [rows] = await db.query(query);

  return rows;
});