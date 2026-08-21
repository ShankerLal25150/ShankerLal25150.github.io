import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),

  title: {
    default: "Shanker Lal Meghwar",
    template: `%s | Shanker Lal Meghwar`,
  },

  description:
    "Computer Science graduate focused on Machine Learning, Data Science, and practical software systems.",

  openGraph: {
    title: "Shanker Lal Meghwar",
    description:
      "Computer Science graduate focused on Machine Learning, Data Science, and practical software systems.",
    url: DATA.url,
    siteName: "Shanker Lal Meghwar",
    locale: "en_US",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  twitter: {
    title: "Shanker Lal Meghwar",
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen w-full bg-[#f7f7f5] text-[#171717] dark:bg-[#0f1012] dark:text-[#f5f5f5]">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <TooltipProvider delayDuration={0}>
            <main className="min-h-screen w-full">
              {children}
            </main>

            <Analytics />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}