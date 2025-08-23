
import "../globals.css";

import { Toaster } from "sonner";
import { ThemeProvider } from "next-themes";
import Navbar from "../components/Navbar";


export const metadata = {
  title: "NextMart",
  description: "Simple product app with NextAuth",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className=" bg-background text-foreground"  cz-shortcut-listen="true">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          <main className="max-w-7xl mx-auto px-6 py-10">{children}</main>
          <Toaster richColors position="top-right" />
          <footer className="border-t mt-16 px-6 py-8 text-sm text-center">
            © {new Date().getFullYear()} NextMart
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
