"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useGuides } from "@/hooks/api-hooks";

export default function GuideDetailClient({ slug }: { slug: string }) {
  const { data, isPending, error } = useGuides();

  if (isPending) return <div className="mx-auto max-w-4xl px-4 py-12 text-muted-foreground">Loading…</div>;
  if (error) return <div className="mx-auto max-w-4xl px-4 py-12 text-destructive">Failed to load.</div>;

  const guide = data.data.find((g) => g.slug === slug);
  if (!guide) return notFound();

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link href="/guides" className="font-display text-xs uppercase tracking-widest text-muted-foreground hover:text-neon-pink">
        ← Back to guides
      </Link>
      <div className="mt-3">
        <span className="font-display text-xs uppercase tracking-widest text-neon-yellow">{guide.category}</span>
        <h1 className="mt-1 font-display text-3xl font-bold uppercase leading-tight sm:text-5xl">{guide.title}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{guide.description}</p>
      </div>
      <div className="mt-6 aspect-[21/9] overflow-hidden rounded-lg border border-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={guide.thumbnail} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="space-y-4 text-[15px] leading-relaxed">
          {guide.body.map((para, i) => (
            <p key={i} id={`s${i + 1}`}>{para}</p>
          ))}
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-lg border border-border bg-card p-4">
            <div className="font-display text-xs uppercase tracking-widest text-muted-foreground">On this page</div>
            <ol className="mt-2 space-y-1 text-sm">
              {guide.body.map((p, i) => (
                <li key={i}>
                  <a href={`#s${i + 1}`} className="text-muted-foreground hover:text-neon-pink">
                    {i + 1}. {p.slice(0, 42)}{p.length > 42 ? "…" : ""}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </article>
  );
}
