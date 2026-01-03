import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ConditionalNavigation from "@/components/ConditionalNavigation";
import I18nProvider from "@/components/I18nProvider";
import ZaloChatButton from "@/components/ZaloChatButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IntSoft - Đối tác công nghệ hàng đầu",
  description:
    "IntSoft là công ty công nghệ hàng đầu chuyên về phát triển phần mềm, tư vấn chuyển đổi số và cung cấp giải pháp công nghệ toàn diện.",
  keywords: "công nghệ, phát triển phần mềm, chuyển đổi số, IT, SoftBank",
  authors: [{ name: "IntSoft" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <I18nProvider>
          <ConditionalNavigation />
          {children}
          <ZaloChatButton />
        </I18nProvider>
      </body>
    </html>
  );
}
