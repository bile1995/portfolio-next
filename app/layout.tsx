import type { Metadata } from "next";
import { Bricolage_Grotesque, Public_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Public_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Bile Mohammed | Full-Stack Developer",
  description: "Portfolio of Bile Mohammed, a full-stack web developer based in Addis Ababa.",
};

const themeScript =
  'try{if(localStorage.getItem("theme")!=="light")document.documentElement.classList.add("dark")}catch(e){}';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={[display.variable, body.variable].join(" ")}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-[family-name:var(--font-body)] antialiased">{children}</body>
    </html>
  );
}