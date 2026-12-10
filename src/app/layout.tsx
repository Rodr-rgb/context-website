import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { MotionProvider } from "@/components/motion-provider";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["600", "700", "800"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "CONTEXT | The creator matching platform", template: "%s | CONTEXT" },
  description:
    "CONTEXT matches content creators with the companies that fit their style, niche and audience. Create your profile and get matched.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bricolage.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {/* Enables scroll-reveal hidden states only when JS runs, and applies dashboard appearance early */}
        <Script id="motion-flag" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js-motion');
          /* Dashboard appearance settings, applied before paint so a dark dashboard never flashes light */
          try{if(location.pathname.indexOf('/dashboard')>-1){var s=JSON.parse(localStorage.getItem('context-settings')||'{}'),t=s.theme||'light',r=document.documentElement;if(t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches))r.dataset.dashTheme='dark';if(s.reduceMotion)r.dataset.dashMotion='reduced'}}catch(e){}`}
        </Script>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:text-mist focus:px-4 focus:py-2 focus:font-semibold">
          Skip to content
        </a>
        {children}
        <MotionProvider />
      </body>
    </html>
  );
}
