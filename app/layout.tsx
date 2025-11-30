// app/layout.tsx
import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "ثبت‌نام بازدیدکنندگان نمایشگاه | شرکت معدنی و صنعتی",
  description: "فرم ثبت‌نام بازدیدکنندگان از نمایشگاه",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        {children}
        <Toaster position="top-center" richColors dir="rtl" />
      </body>
    </html>
  );
}
