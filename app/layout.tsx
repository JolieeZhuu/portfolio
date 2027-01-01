import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono, Carlito } from "next/font/google";
import localFont from 'next/font/local';
import "@/app/globals.css"
import { cn } from "@/lib/utils";

const jetbrainsMono = JetBrains_Mono({subsets:['latin'],variable:'--font-mono'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const atkinsonMono = localFont({
    src: '../public/fonts/AtkinsonHyperlegibleMono-VariableFont_wght.ttf',
    display: 'swap',
    fallback: ['monospace']
});

const carlito = Carlito({
  weight: ['400', '700'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: "Jolie Zhu",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
        <html
        lang="en"
        className={cn("h-full h-screen overflow-y-auto scrollbar-thin scrollbar-thumb-[var(--secondary)]", "antialiased", atkinsonMono.className, jetbrainsMono.className, geistSans.variable, geistMono.variable, "font-mono", jetbrainsMono.variable)}
        >
        <body className="min-h-full flex flex-col">
            <div className="flex flex-col">
                {children}
            </div>
        </body>
        </html>
    </>
  );
}
