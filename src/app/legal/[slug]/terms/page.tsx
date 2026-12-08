import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Scale } from "lucide-react";
import { LEGAL_SLUGS, getLegalApp } from "@/lib/legal";

export function generateStaticParams() {
  return LEGAL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getLegalApp(slug);
  return {
    title: app ? `${app.appName} — Terms of Service` : "Terms of Service",
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function UnlistedAppTermsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getLegalApp(slug);
  if (!app) {
    notFound();
  }

  return (
    <div className="bg-[#09090b] text-zinc-300 min-h-screen py-20 px-6 flex flex-col items-center">
      <div className="w-full max-w-3xl space-y-10">
        <header className="space-y-3 border-b border-zinc-800 pb-6">
          <div className="inline-flex items-center gap-1.5 text-zinc-400 text-[10px] font-bold tracking-wider uppercase">
            <Scale className="w-3.5 h-3.5 text-blue-400" />
            RK Dev Studios &middot; App Terms of Service
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {app.appName} — Terms of Service
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
            <span>Effective Date: {app.effectiveDate}</span>
            <span className="font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
              {app.packageId}
            </span>
          </div>
        </header>

        <article className="text-xs sm:text-sm text-zinc-400 space-y-7 leading-relaxed">
          {app.termsSections.map((section) => (
            <section key={section.heading} className="space-y-2.5">
              <h2 className="text-base font-bold text-white tracking-tight">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}

          <section className="p-5 rounded-xl border border-[#1f1f27] bg-[#101014] space-y-2 text-xs text-zinc-400">
            <h2 className="text-sm font-bold text-white">Contact Us</h2>
            <p>
              Email:{" "}
              <a
                href={`mailto:${app.contactEmail}`}
                className="text-blue-400 hover:underline font-semibold"
              >
                {app.contactEmail}
              </a>
            </p>
            <p>Nellore, Andhra Pradesh – 524002, India</p>
          </section>
        </article>
      </div>
    </div>
  );
}
