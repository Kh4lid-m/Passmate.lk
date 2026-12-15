import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PassMate.lk | Free O/L & A/L Exam Preparation",
  description: "Free exam preparation resources for Sri Lankan O/L and A/L students in Sinhala, Tamil and English.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="si"><body>{children}</body></html>;
}
