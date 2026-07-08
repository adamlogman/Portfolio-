import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/portfolio/PageShell";
import { Reveal } from "@/components/portfolio/Section";
import { FileText, BookOpen, PenLine, Mic, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/research")({
  component: ResearchPage,
  head: () => ({
    meta: [
      { title: "Research & Publications — Adam Logman" },
      {
        name: "description",
        content:
          "Research papers, technical articles, Medium posts, tutorials, blog posts, and conference presentations by Adam Logman.",
      },
      { property: "og:title", content: "Research & Publications — Adam Logman" },
      { property: "og:description", content: "Papers, articles, tutorials, and talks." },
      { property: "og:url", content: "/research" },
    ],
    links: [{ rel: "canonical", href: "/research" }],
  }),
});

const categories = [
  { icon: FileText, label: "Research papers" },
  { icon: BookOpen, label: "Technical articles" },
  { icon: PenLine, label: "Medium & blog posts" },
  { icon: Mic, label: "Conference talks" },
];

const items = [
  { type: "Article", title: "Grounding LLMs: a practical guide to production RAG", note: "Coming soon", tags: ["RAG", "LLMs"] },
  { type: "Tutorial", title: "From notebooks to production: an MLOps starter", note: "Coming soon", tags: ["MLOps", "Python"] },
  { type: "Talk", title: "Build with AI — building Gemini apps that ship", note: "GDG on Campus", tags: ["Gemini", "GenAI"] },
  { type: "Blog", title: "Teaching Physics with Python simulations", note: "Coming soon", tags: ["Teaching", "Python"] },
];

function ResearchPage() {
  return (
    <PageShell
      eyebrow="Research & Publications"
      title={<>Writing, <span className="gradient-text">research</span>, and talks.</>}
      description="A home for papers, technical articles, Medium posts, tutorials, and conference presentations — add new pieces as they publish."
    >
      <Prose>
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.05}>
                <div className="flex items-center gap-3 rounded-2xl border border-border bg-card/50 p-4 backdrop-blur">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div className="text-sm font-medium">{c.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 space-y-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.04}>
              <article className="group flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-border bg-card/50 p-6 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-electric/50">
                <div className="max-w-3xl">
                  <div className="text-xs uppercase tracking-wider text-electric">{it.type}</div>
                  <h2 className="mt-1 text-xl font-semibold">{it.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{it.note}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {it.tags.map((t) => (
                      <span key={t} className="rounded-full border border-border bg-background/50 px-2.5 py-0.5 text-xs text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </article>
            </Reveal>
          ))}
        </div>
      </Prose>
    </PageShell>
  );
}
