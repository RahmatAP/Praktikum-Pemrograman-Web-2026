import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Portal Praktikum Web", description: "Portal mahasiswa praktikum web" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id"><body>{children}</body></html>;
}
