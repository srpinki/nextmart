import "../globals.css";

import { Toaster } from "sonner";
import { ThemeProvider } from "next-themes";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "NextMart",
  description: "Simple product app with NextAuth",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className=" bg-background text-foreground"
        cz-shortcut-listen="true"
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          <main className="max-w-7xl mx-auto px-6 py-10">{children}</main>
          <Toaster richColors position="top-right" />
          <div className="bg-[#020817] text-white">
            <Footer />
            <footer className="border-t border-gray-500 mt-16 px-6 py-8 text-sm text-center">
              © {new Date().getFullYear()} NextMart
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
