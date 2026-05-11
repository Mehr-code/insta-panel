// drizzle.config.ts
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "sqlite", // تغییر به sqlite
  dbCredentials: {
    url: "file:local.db", // نام فایل دیتابیس که خودکار ساخته می‌شود
  },
});
