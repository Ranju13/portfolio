import type { Metadata } from "next";
import Navigation from "./Navigation";
import "./globals.css";
import Header from "./Header";

export const metadata: Metadata = {
  title: "Ranjeet Kannnan",
  description: "Ranjeet Kannan Murugesan's Personal Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <Navigation />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
