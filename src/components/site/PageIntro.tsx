import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-3xl px-4 pt-16 pb-12 text-center sm:pt-24">
      <p className="inline-block rounded-sm border-2 border-border bg-card/70 px-3 py-1 text-xs font-semibold tracking-widest text-diamond uppercase backdrop-blur-sm">
        {eyebrow}
      </p>
      <h1 className="text-shadow-block mt-5 text-4xl leading-tight font-bold text-balance sm:text-6xl">
        {title}
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-muted-foreground">{children}</p>
    </section>
  );
}

export function FeatureGrid({
  items,
}: {
  items: ReadonlyArray<{ icon: ReactNode; title: string; text: string }>;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="panel p-6">
          <span className="flex size-11 items-center justify-center rounded-sm bg-primary/15 text-primary [&_svg]:size-6">
            {item.icon}
          </span>
          <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
        </div>
      ))}
    </div>
  );
}
