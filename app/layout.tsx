import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://cove.kainee.pro"),
  title: "Cove UI: an open-source React design system",
  description: "An open-source React design system, built in Figma and code side by side. Install with the shadcn CLI and own the code.",
  openGraph: {
    title: "Cove UI",
    description: "An open-source React design system, built in Figma and code side by side.",
    url: "https://cove.kainee.pro",
    siteName: "Cove UI",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F7F5" },
    { media: "(prefers-color-scheme: dark)", color: "#11100F" },
  ],
};

// Applies the saved or system theme before paint, so the page never flashes the wrong one.
const THEME_SCRIPT = `try{var t=localStorage.getItem("cove-theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";if(t==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
