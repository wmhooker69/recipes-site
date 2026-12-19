import type { ReactNode } from "react";

export const metadata = { title: "30-Minute Recipes" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
