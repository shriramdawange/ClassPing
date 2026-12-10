import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClassPing — Academy management, made simple",
  description: "The calm, clear workspace for running your coaching institute.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
