import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Trash2 } from "lucide-react";
import { LEGAL_APPS, getLegalApp } from "@/lib/legal";

export function generateStaticParams() {
  return Object.values(LEGAL_APPS)
    .filter((app) => Boolean(app.deleteAccount))
    .map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getLegalApp(slug);
  return {
    title: app
      ? `${app.appName} — Account Deletion`
      : "Account Deletion",
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function UnlistedDeleteAccountPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getLegalApp(slug);
  if (!app || !app.deleteAccount) {
    notFound();
  }

  return (
    <div className="bg-[#09090b] text-zinc-300 min-h-screen py-20 px-6 flex flex-col items-center">
      <div className="w-full max-w-3xl space-y-10">
        <header className="space-y-3 border-b border-zinc-800 pb-6">
          <div className="inline-flex items-center gap-1.5 text-zinc-400 text-[10px] font-bold tracking-wider uppercase">
            <Trash2 className="w-3.5 h-3.5 text-rose-400" />
            RK Dev Studios &middot; Account Deletion
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {app.appName} — Delete Account
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
            <span className="font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
              {app.packageId}
            </span>
          </div>
        </header>

        <article className="text-xs sm:text-sm text-zinc-400 space-y-7 leading-relaxed">
          <p className="text-zinc-300">{app.deleteAccount.summary}</p>

          <section className="space-y-2.5">
            <h2 className="text-base font-bold text-white tracking-tight">
              Delete Directly Inside {app.appName}
            </h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              {app.deleteAccount.inAppSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-bold text-white tracking-tight">
              Data Permanently Deleted
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              {app.deleteAccount.whatIsDeleted.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-bold text-white tracking-tight">
              Data Retained Locally on Your Device
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              {app.deleteAccount.whatStaysOnDevice.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="p-5 rounded-xl border border-[#1f1f27] bg-[#101014] space-y-2 text-xs text-zinc-400">
            <h2 className="text-sm font-bold text-white">
              Request Deletion via Email
            </h2>
            <p>{app.deleteAccount.emailInstructions}</p>
            <p className="pt-1">
              Support Email:{" "}
              <a
                href={`mailto:${app.contactEmail}`}
                className="text-blue-400 hover:underline font-semibold"
              >
                {app.contactEmail}
              </a>
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
