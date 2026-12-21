import type { ReactNode } from "react";

// Built into the page, so browsers don't request a missing /favicon.ico.
const icon =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='14' fill='%23b4451f'/><path d='M16 8v8l5 3' fill='none' stroke='white' stroke-width='3' stroke-linecap='round'/></svg>";

export const metadata = { title: "30-Minute Recipes", icons: { icon } };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
