import "../globals.css";

export default function AuthLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh bg-background text-foreground" cz-shortcut-listen="true">
        {children}
      </body>
    </html>
  );
}


