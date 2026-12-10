import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

// Public marketing pages: floating glass navigation bar on top, footer below.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="flex-1 pt-[88px]">{children}</main>
      <Footer />
    </>
  );
}
