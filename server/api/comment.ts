import { db } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { comment } = body;

  // ⚠️ Input tidak disanitasi (XSS Attack)
  const query = `INSERT INTO comments (comment) VALUES ('${comment}')`;
  await db.query(query);

  return { message: "Komentar terkirim!" };
});