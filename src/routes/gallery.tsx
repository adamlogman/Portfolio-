import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/portfolio/PageShell";
import { Reveal } from "@/components/portfolio/Section";
import { Image as ImageIcon } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({
    meta: [
      { title: "Gallery — Adam Logman" },
      {
        name: "description",
        content:
          "Photos from conferences, teaching sessions, GDG events, hackathons, workshops, community activities, and professional portraits.",
      },
      { property: "og:title", content: "Gallery — Adam Logman" },
      { property: "og:description", content: "Conferences, teaching, GDG events, hackathons, and more." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
});

const categories = [
  "Conferences",
  "Teaching",
  "GDG events",
  "Hackathons",
  "Workshops",
  "Community",
  "Portraits",
];

const items = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  label: categories[i % categories.length],
  aspect: i % 5 === 0 ? "aspect-[4/5]" : i % 3 === 0 ? "aspect-square" : "aspect-[4/3]",
  gradient: [
    "from-electric/25 via-purple-accent/15 to-cyan-accent/25",
    "from-purple-accent/25 via-electric/15 to-cyan-accent/25",
    "from-cyan-accent/25 via-electric/15 to-purple-accent/25",
  ][i % 3],
}));

function GalleryPage() {
  return (
    <PageShell
      eyebrow="Gallery"
      title={<>Moments & <span className="gradient-text">memories</span>.</>}
      description="Placeholders ready for real photos from conferences, teaching, GDG events, hackathons, workshops, and community activities."
    >
      <Prose>
        <Reveal>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <span
                key={c}
                className="rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground backdrop-blur"
              >
                {c}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((it, i) => (
            <Reveal key={it.id} delay={i * 0.03}>
              <div className={`mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${it.gradient} ${it.aspect}`}>
                <div className="relative h-full w-full">
                  <div className="absolute inset-0 grid-bg opacity-40" />
                  <div className="absolute inset-0 grid place-items-center text-muted-foreground">
                    <ImageIcon className="h-8 w-8 opacity-60" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-4">
                    <div className="text-xs uppercase tracking-wider text-electric">{it.label}</div>
                    <div className="mt-0.5 text-sm">Placeholder — swap with photo</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Prose>
    </PageShell>
  );
}
