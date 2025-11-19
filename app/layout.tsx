import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "simulation reboot",
  description: "Building what's next through curiosity and adaptation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

