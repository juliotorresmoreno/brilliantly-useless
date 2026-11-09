import { env } from "cloudflare:workers";

export async function isEnrolled(userId: string, courseSlug: string): Promise<boolean> {
  const row = await env.DB.prepare(
    "SELECT 1 AS found FROM enrollments WHERE user_id = ? AND course_slug = ?",
  )
    .bind(userId, courseSlug)
    .first();
  return row !== null;
}

export async function enroll(userId: string, courseSlug: string): Promise<void> {
  await env.DB.prepare(
    "INSERT OR IGNORE INTO enrollments (user_id, course_slug, enrolled_at) VALUES (?, ?, ?)",
  )
    .bind(userId, courseSlug, Date.now())
    .run();
}

export async function unenroll(userId: string, courseSlug: string): Promise<void> {
  await env.DB.prepare(
    "DELETE FROM enrollments WHERE user_id = ? AND course_slug = ?",
  )
    .bind(userId, courseSlug)
    .run();
}
