import Link from "next/link";
import { connection } from "next/server";

export default async function NotFound() {
  // Render on each request. A prebuilt page is served by the host without running the app,
  // so its request.finished line would be missing from the logs.
  await connection();

  return (
    <main>
      <h1>Page not found</h1>
      <Link href="/">Back to 30-Minute Recipes</Link>
    </main>
  );
}
