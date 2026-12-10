import Image from "next/image";
import type { ReactNode } from "react";
import { asset } from "@/lib/asset";

export function AuthShell({ image, quote, children }: { image: string; quote: string; children: ReactNode }) {
  return (
    <section className="grid min-h-[calc(100dvh-88px)] lg:grid-cols-2">
      <div className="flex items-center justify-center px-5 py-14 sm:px-8">
        <div className="w-full max-w-md">{children}</div>
      </div>
      <div className="relative hidden overflow-hidden m-3 rounded-[2rem] bg-paper-deep lg:block">
        <Image src={asset(image)} alt="" fill sizes="50vw" className="object-cover " />
        <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/30 to-transparent" />
        <p className="headline absolute inset-x-10 bottom-10 text-3xl text-ink">{quote}</p>
      </div>
    </section>
  );
}
