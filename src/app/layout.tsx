import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Nijas M A | MERN Stack Developer",
  description:
    "Portfolio of Nijas M A, a MERN Stack Developer experienced in React, Next.js, Node.js, Express.js, TypeScript and MongoDB.",
  keywords: [
    "Nijas M A",
    "MERN Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Full Stack Developer"
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
