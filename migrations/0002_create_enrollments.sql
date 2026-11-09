CREATE TABLE IF NOT EXISTS enrollments (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_slug TEXT NOT NULL,
  enrolled_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, course_slug)
);
