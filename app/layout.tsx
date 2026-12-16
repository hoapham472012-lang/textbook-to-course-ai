
import type { ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TextbookAI | Learning Workspace",
  description: "Data-driven Learning Platform",
};

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        <link
          rel="stylesheet"
          href="/globals.css?v=042"
        />

        <link
          rel="stylesheet"
          href="/learning.css?v=042"
        />
      </head>

      <body>{children}</body>
    </html>
  );
}
