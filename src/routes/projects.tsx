import { useState, useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Github, ExternalLink, Filter } from "lucide-react";
import { PageShell, Prose } from "@/components/portfolio/PageShell";
import { Reveal } from "@/components/portfolio/Section";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  head: () => ({
    meta: [
      { title: "Projects — Adam Logman" },
      {
        name: "description",
        content:
          "Selected projects across AI, machine learning, computer vision, NLP, RAG systems, Python libraries, data science, and open source.",
      },
      { property: "og:title", content: "Projects — Adam Logman" },
      { property: "og:description", content: "AI, ML, CV, NLP, RAG, and open-source projects." },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
});

type Category =
  | "Artificial Intelligence"
  | "Machine Learning"
  | "Computer Vision"
  | "Natural Language Processing"
  | "RAG Systems"
  | "Python Libraries"
  | "Data Science"
  | "Open Source";

const CATEGORIES: Category[] = [
  "Artificial Intelligence",
  "Machine Learning",
  "Computer Vision",
  "Natural Language Processing",
  "RAG Systems",
  "Python Libraries",
  "Data Science",
  "Open Source",
];

type Project = {
  title: string;
  category: Category;
  desc: string;
  tech: string[];
  github: string;
  demo: string;
  challenges: string;
  results: string;
  gradient: string;
};

const projects: Project[] = [
  {
    title: "Air Quality Forecasting",
    category: "Data Science",
    desc: "Continent-scale PM2.5 forecasting fusing satellite imagery with ground sensors.",
    tech: ["PyTorch", "MLflow", "GCP", "XGBoost"],
    github: "#",
    demo: "#",
    challenges: "Sparse ground truth, sensor drift, and heavy geospatial preprocessing across dozens of cities.",
    results: "Reduced forecast MAE by ~22% vs. baseline; models used in public dashboards.",
    gradient: "from-electric to-cyan-accent",
  },
  {
    title: "Enterprise RAG Assistant",
    category: "RAG Systems",
    desc: "Production RAG with hybrid retrieval, guardrails, evaluation harness, and grounded citations.",
    tech: ["LangChain", "OpenAI", "Qdrant", "FastAPI"],
    github: "#",
    demo: "#",
    challenges: "Grounding, hallucination control, and continuous evaluation on evolving corpora.",
    results: "95%+ groundedness on golden set; deployed to enterprise customers.",
    gradient: "from-purple-accent to-electric",
  },
  {
    title: "Vision-Based Crop Analysis",
    category: "Computer Vision",
    desc: "YOLO-powered crop health and disease detection for smallholder farms.",
    tech: ["YOLOv8", "OpenCV", "PyTorch"],
    github: "#",
    demo: "#",
    challenges: "Field-realistic lighting, class imbalance, and edge inference on low-power devices.",
    results: "0.87 mAP on validation; runs at 15 FPS on-device.",
    gradient: "from-cyan-accent to-purple-accent",
  },
  {
    title: "Multilingual News Classifier",
    category: "Natural Language Processing",
    desc: "Transformer-based multilingual news topic and sentiment classifier.",
    tech: ["HuggingFace", "Transformers", "PyTorch"],
    github: "#",
    demo: "#",
    challenges: "Low-resource languages, noisy labels, and domain drift.",
    results: "0.91 macro-F1 across 6 languages.",
    gradient: "from-electric to-purple-accent",
  },
  {
    title: "AutoAgent Framework",
    category: "Artificial Intelligence",
    desc: "Lightweight framework for building tool-using LLM agents with evaluation.",
    tech: ["Python", "OpenAI", "Pydantic"],
    github: "#",
    demo: "#",
    challenges: "Deterministic evaluation of stochastic agents; safe tool use.",
    results: "Powers multiple internal automations.",
    gradient: "from-purple-accent to-cyan-accent",
  },
  {
    title: "Tabular ML Baselines",
    category: "Machine Learning",
    desc: "Reusable gradient-boosting + feature-engineering baselines for tabular problems.",
    tech: ["scikit-learn", "LightGBM", "Optuna"],
    github: "#",
    demo: "#",
    challenges: "Robust cross-validation and leakage control across many datasets.",
    results: "Top-100 Zindi finishes across multiple competitions.",
    gradient: "from-cyan-accent to-electric",
  },
  {
    title: "dataclean-py",
    category: "Python Libraries",
    desc: "Opinionated Python library for cleaning, profiling, and preparing tabular data.",
    tech: ["Python", "Pandas", "Polars"],
    github: "#",
    demo: "#",
    challenges: "Ergonomic API that scales from small CSVs to large parquet workloads.",
    results: "Used in bootcamps and internal projects.",
    gradient: "from-electric to-cyan-accent",
  },
  {
    title: "AI Bootcamp Platform",
    category: "Open Source",
    desc: "Learning platform used to train 500+ students in ML fundamentals across GDG events.",
    tech: ["React", "Python", "Community"],
    github: "#",
    demo: "#",
    challenges: "Curriculum sequencing for wildly different starting points.",
    results: "500+ learners across cohorts.",
    gradient: "from-purple-accent to-electric",
  },
];

function ProjectsPage() {
  const [active, setActive] = useState<Category | "All">("All");
  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  return (
    <PageShell
      eyebrow="Projects"
      title={<>Every <span className="gradient-text">project</span>.</>}
      description="Filter by category to explore AI, ML, computer vision, NLP, RAG, Python libraries, data science, and open-source work."
    >
      <Prose>
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <div className="mr-2 inline-flex items-center gap-2 text-sm text-muted-foreground">
              <Filter className="h-4 w-4" /> Filter
            </div>
            {(["All", ...CATEGORIES] as const).map((c) => {
              const on = active === c;
              return (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-all ${
                    on
                      ? "border-electric bg-electric/10 text-foreground"
                      : "border-border bg-card/50 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.04}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/50 backdrop-blur transition-all hover:-translate-y-1 hover:border-electric/50 hover:shadow-2xl hover:shadow-electric/10">
                <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.gradient}`}>
                  <div className="absolute inset-0 grid-bg opacity-40" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                  <div className="absolute bottom-3 left-4 rounded-full bg-background/60 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-foreground backdrop-blur">
                    {p.category}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{p.desc}</p>

                  <div className="mt-4 space-y-2 text-xs">
                    <div>
                      <span className="font-semibold text-foreground">Challenges: </span>
                      <span className="text-muted-foreground">{p.challenges}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-foreground">Results: </span>
                      <span className="text-muted-foreground">{p.results}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-background/50 px-2.5 py-0.5 text-xs text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center gap-2 pt-5">
                    <a href={p.github} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent">
                      <Github className="h-3.5 w-3.5" /> Code
                    </a>
                    <a href={p.demo} className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium text-background transition-transform hover:scale-105">
                      <ExternalLink className="h-3.5 w-3.5" /> Live
                    </a>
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
