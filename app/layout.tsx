import type { Metadata } from "next";
import "./globals.css";
import { sofiaPro } from "./fonts/sofia-pro";
import { Footer } from "@/components/blocks/footer";
import { CallToActionConditional } from "@/components/blocks/call-to-action-conditional";

export const metadata: Metadata = {
  title: "Ali Fulton Golf",
  description: "Ali Fulton Golf is a golf coaching service that provides one-to-one coaching from £X, built around your swing, your goals, and your pace of improvement.",
  icons: {
    icon: [
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-brand-light dark:bg-brand-dark overflow-x-hidden">
      <body
        className={`${sofiaPro.variable} antialiased font-sans bg-brand-light dark:bg-brand-dark`}
      >
        {children}
        <CallToActionConditional />
        <Footer />
      </body>
    </html>
  );
}
