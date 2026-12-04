import type { App } from "@/content/site";

export default function Apps({ items }: { items: App[] }) {
  return (
    <div className="mt-6 grid gap-x-10 gap-y-8 border-t border-line pt-6 md:grid-cols-2">
      {items.map((p) => (
        <article key={p.title}>
          <div className="flex items-baseline justify-between gap-6">
            <h3 className="text-[22px] font-semibold tracking-tight">{p.title}</h3>
            <a href={p.live} className="text-[14px] underline underline-offset-4">App</a>
          </div>
          <p className="mt-1 text-[15px] text-ink-2">{p.summary}</p>
        </article>
      ))}
    </div>
  );
}
