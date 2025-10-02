import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/theme/theme-provider";

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FornixAI ",
  description:
    "FornixAI designs and builds SEO-friendly websites, content, and automations that help small businesses get discovered and booked online.",
  openGraph: {
    title: "FornixAI Small Business Websites & SEO",
    description:
      "Web design, local SEO, and automation services crafted for small businesses ready to grow their online presence.",
    url: "https://fornixai.tech",
    siteName: "FornixAI",
    images: [
      {
        url: "https://fornixai.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "FornixAI",
      },
    ],
  },
  metadataBase: new URL("https://fornixai.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-theme="dark" suppressHydrationWarning>
      <body className={`${sans.variable} ${display.variable} antialiased`}>
        <ThemeProvider>
          <div className="relative flex min-h-screen flex-col overflow-hidden">
            <div className="pointer-events-none absolute inset-0">
              <div className="glow-orb absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(99,102,241,0.35),_transparent_65%)] blur-3xl" />
              <div className="glow-orb absolute bottom-[-20%] right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(236,72,153,0.25),_transparent_60%)] blur-3xl" />
            </div>
            <Header />
            <main className="relative flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
