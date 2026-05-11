// db/index.ts
import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";

const client = createClient({
  url: "file:local.db", // دیتابیس در این فایل ذخیره می‌شود
});

export const db = drizzle(client);
