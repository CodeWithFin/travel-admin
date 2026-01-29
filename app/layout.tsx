import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Travel Blog Admin",
  description: "Content management system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased" style={{ backgroundColor: '#FAFAFA' }}>
        <div className="fixed inset-0 technical-grid pointer-events-none opacity-50"></div>
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
