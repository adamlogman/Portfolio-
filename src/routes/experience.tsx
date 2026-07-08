import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/portfolio/PageShell";
import { Reveal } from "@/components/portfolio/Section";
import { Briefcase, Bot, GraduationCap, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/experience")({
  component: ExperiencePage,
  head: () => ({
    meta: [
      { title: "Experience — Adam Logman" },
      {
        name: "description",
        content:
          "Detailed professional experience: Data Scientist at AirQo, AI Agent Intern at NeuralSeek, and Cambridge Physics teacher.",
      },
      { property: "og:title", content: "Experience — Adam Logman" },
      { property: "og:description", content: "AirQo, NeuralSeek, Cambridge Physics teaching, and more." },
      { property: "og:url", content: "/experience" },
    ],
    links: [{ rel: "canonical", href: "/experience" }],
  }),
});

const roles = [
  {
    icon: Briefcase,
    company: "AirQo",
    role: "Data Scientist",
    period: "2024 — Present",
    location: "Remote · Africa",
    intro:
      "Building continent-scale air-quality forecasting pipelines that fuse satellite imagery with a network of low-cost ground sensors.",
    points: [
      "Designed PM2.5 forecasting models using PyTorch and gradient-boosted ensembles.",
      "Built reproducible training and evaluation pipelines with MLflow and DVC.",
      "Deployed inference services to GCP with monitoring, drift detection, and rollback.",
      "Collaborated with domain scientists to translate research into production models.",
      "Published dashboards used by public health researchers and policymakers.",
    ],
    tags: ["PyTorch", "MLflow", "GCP", "Time Series", "Geospatial"],
  },
  {
    icon: Bot,
    company: "NeuralSeek",
    role: "AI Agent Intern",
    period: "2023 — 2024",
    location: "Remote",
    intro:
      "Prototyped and shipped enterprise AI agents — retrieval-augmented, tool-using, and evaluated end-to-end.",
    points: [
      "Designed multi-step AI agents with tool use and workflow automation.",
      "Built RAG pipelines with hybrid retrieval, reranking, and grounded citations.",
      "Engineered prompts and templates for enterprise-grade reliability.",
      "Set up LLM evaluation harnesses: golden sets, judge models, regression tests.",
      "Integrated agents into customer workflows via APIs and webhooks.",
    ],
    tags: ["LLMs", "Agents", "RAG", "Prompt Engineering", "Evaluation", "Enterprise AI"],
  },
  {
    icon: GraduationCap,
    company: "Cambridge Curriculum",
    role: "Physics Teacher",
    period: "2019 — Present",
    location: "In-person & online",
    intro:
      "Teaching Physics to Cambridge Lower Secondary and IGCSE students — the discipline that first taught me how to explain hard things simply.",
    points: [
      "Lesson planning aligned to Cambridge Lower Secondary and IGCSE syllabi.",
      "Practical, experiment-first teaching — mechanics, waves, electricity, modern physics.",
      "Simplifying difficult concepts using analogies, visuals, and coded simulations.",
      "Developing worksheets, past-paper packs, and revision materials.",
      "Preparing students for checkpoint and IGCSE examinations with consistent results.",
      "Integrating technology — Python simulations, interactive notebooks — into lessons.",
    ],
    tags: ["Cambridge IGCSE", "Pedagogy", "Curriculum Design", "STEM"],
  },
];

function ExperiencePage() {
  return (
    <PageShell
      eyebrow="Experience"
      title={<>Where I've <span className="gradient-text">worked</span>.</>}
      description="From continent-scale ML systems to enterprise AI agents to Cambridge Physics classrooms — the roles that shaped how I build."
    >
      <Prose>
        <div className="space-y-8">
          {roles.map((r, i) => (
            <Reveal key={r.company} delay={i * 0.05}>
              <article className="relative overflow-hidden rounded-3xl border border-border bg-card/50 p-8 backdrop-blur sm:p-10">
                <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-electric/15 to-purple-accent/10 blur-3xl" />
                <div className="relative">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                        <r.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                          {r.role} · <span className="text-muted-foreground">{r.company}</span>
                        </h2>
                        <div className="mt-1 text-sm text-muted-foreground">
                          {r.period} · {r.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
                    {r.intro}
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {r.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-electric" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {r.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-background/50 px-2.5 py-0.5 text-xs text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Prose>
    </PageShell>
  );
}
