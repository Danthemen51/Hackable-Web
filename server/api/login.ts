import { db } from "~/server/utils/db";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { username, password } = body;

  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  const [rows] = await db.query(query);

  if (Array.isArray(rows) && rows.length > 0) {
    setCookie(event, "auth", "true", { path: "/" });
    return { success: true };
  } else {
    return { success: false, message: "Login Gagal!" };
  }
});