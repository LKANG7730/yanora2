import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YanoraAN | 医美整形平台",
  description: "专业医美整形平台",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
