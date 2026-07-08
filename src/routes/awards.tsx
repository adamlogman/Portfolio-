import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/portfolio/PageShell";
import { Reveal } from "@/components/portfolio/Section";
import { Award, Medal, Trophy, Star, Sparkles } from "lucide-react";

export const Route = createFileRoute("/awards")({
  component: AwardsPage,
  head: () => ({
    meta: [
      { title: "Awards & Achievements — Adam Logman" },
      {
        name: "description",
        content:
          "Kaggle Expert, Top 100 Zindi Data Scientist, former #1 in Sudan on Zindi, competition medals, certificates, and more.",
      },
      { property: "og:title", content: "Awards — Adam Logman" },
      { property: "og:description", content: "Recognition, medals, and certificates." },
      { property: "og:url", content: "/awards" },
    ],
    links: [{ rel: "canonical", href: "/awards" }],
  }),
});

const awards = [
  { icon: Star, title: "Kaggle Expert", org: "Kaggle", note: "Global recognition on the world's largest data science platform.", gradient: "from-electric to-cyan-accent" },
  { icon: Trophy, title: "Top 100 Zindi Data Scientist", org: "Zindi Africa", note: "Ranked among the top 100 data scientists across Africa.", gradient: "from-purple-accent to-electric" },
  { icon: Medal, title: "Former #1 in Sudan on Zindi", org: "Zindi Africa", note: "Held the #1 national ranking for data science competitions.", gradient: "from-cyan-accent to-purple-accent" },
  { icon: Award, title: "Competition medals", org: "Various", note: "Medals and top-percentile finishes across ML competitions.", gradient: "from-electric to-purple-accent" },
  { icon: Sparkles, title: "Certificates", org: "Google, DeepLearning.AI, more", note: "Certified in ML, GenAI, cloud, and specialized AI topics.", gradient: "from-purple-accent to-cyan-accent" },
  { icon: Trophy, title: "Future awards", org: "Coming soon", note: "Space reserved for the next milestones — this list keeps growing.", gradient: "from-cyan-accent to-electric" },
];

function AwardsPage() {
  return (
    <PageShell
      eyebrow="Awards"
      title={<>Recognition & <span className="gradient-text">milestones</span>.</>}
      description="A running record of competitions, certifications, and moments of recognition — an evolving list, updated as new milestones arrive."
    >
      <Prose>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card/50 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-electric/50 hover:shadow-2xl hover:shadow-electric/10">
                <div className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${a.gradient} opacity-20 blur-2xl transition-opacity group-hover:opacity-40`} />
                <div className={`relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${a.gradient} text-white shadow-lg`}>
                  <a.icon className="h-6 w-6" />
                </div>
                <h2 className="relative mt-5 text-xl font-semibold">{a.title}</h2>
                <div className="relative mt-1 text-xs uppercase tracking-wider text-electric">
                  {a.org}
                </div>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                  {a.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Prose>
    </PageShell>
  );
}
