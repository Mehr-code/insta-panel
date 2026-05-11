// app/page.tsx
import { db } from "../../db";
import { users } from "../../db/schema";

export default async function Home() {
  // گرفتن همه کاربران از دیتابیس
  const allUsers = await db.select().from(users);

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">لیست کاربران:</h1>
      <pre>{JSON.stringify(allUsers, null, 2)}</pre>
      {allUsers.length === 0 && <p>هنوز کاربری ثبت نشده است.</p>}
    </main>
  );
}
