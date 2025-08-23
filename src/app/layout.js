"use client";
import "./globals.css";
import { SessionProvider } from "next-auth/react";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className=" bg-background text-foreground" cz-shortcut-listen="true">
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
