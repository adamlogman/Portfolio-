import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/portfolio/PageShell";
import { Reveal } from "@/components/portfolio/Section";
import { Download, Mail, Linkedin, Github, MapPin } from "lucide-react";

export const Route = createFileRoute("/resume")({
  component: ResumePage,
  head: () => ({
    meta: [
      { title: "Resume — Adam Logman" },
      {
        name: "description",
        content:
          "Resume of Adam Logman — AI Engineer, Data Scientist, educator, and community leader. Download the full CV.",
      },
      { property: "og:title", content: "Resume — Adam Logman" },
      { property: "og:description", content: "Full CV — experience, skills, education, achievements." },
      { property: "og:url", content: "/resume" },
    ],
    links: [{ rel: "canonical", href: "/resume" }],
  }),
});

const skills = [
  "Python", "PyTorch", "TensorFlow", "scikit-learn", "LangChain", "LLMs",
  "RAG", "Prompt Engineering", "Computer Vision", "NLP", "MLOps", "MLflow",
  "Docker", "Kubernetes", "GCP", "AWS", "SQL", "Pandas", "Polars", "FastAPI",
];

const experience = [
  { role: "Data Scientist", org: "AirQo", period: "2024 — Present", bullets: ["PM2.5 forecasting at continental scale.", "Production ML pipelines on GCP.", "MLOps: MLflow, monitoring, drift detection."] },
  { role: "AI Agent Intern", org: "NeuralSeek", period: "2023 — 2024", bullets: ["Enterprise LLM agents with tool use.", "RAG with hybrid retrieval and evaluation.", "Prompt engineering & workflow automation."] },
  { role: "Physics Teacher", org: "Cambridge curriculum", period: "2019 — Present", bullets: ["Lower Secondary and IGCSE Physics.", "Curriculum & materials development.", "Tech-augmented teaching."] },
];

const education = [
  { school: "University of Khartoum", degree: "Faculty of Engineering", period: "—" },
  { school: "Certifications", degree: "Google, DeepLearning.AI, and others", period: "Ongoing" },
];

function ResumePage() {
  return (
    <PageShell
      eyebrow="Resume"
      title={<>My <span className="gradient-text">CV</span>.</>}
      description="A structured view of experience, skills, and education. Download the full PDF for hiring managers and collaborators."
    >
      <Prose>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/50 p-8 backdrop-blur sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <h2 className="font-display text-3xl font-bold">Adam Logman</h2>
                <p className="mt-1 text-muted-foreground">AI Engineer · Data Scientist · Educator</p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> Kigali, Rwanda</span>
                  <a href="mailto:adamlogman@yahoo.com" className="inline-flex items-center gap-1.5 hover:text-foreground"><Mail className="h-4 w-4" /> adamlogman@yahoo.com</a>
                  <a href="https://linkedin.com/" className="inline-flex items-center gap-1.5 hover:text-foreground"><Linkedin className="h-4 w-4" /> LinkedIn</a>
                  <a href="https://github.com/" className="inline-flex items-center gap-1.5 hover:text-foreground"><Github className="h-4 w-4" /> GitHub</a>
                </div>
              </div>
              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric to-purple-accent px-5 py-3 text-sm font-medium text-white shadow-lg shadow-electric/30 transition-transform hover:scale-[1.03]"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[2fr_1fr]">
          <Reveal>
            <section className="rounded-3xl border border-border bg-card/50 p-8 backdrop-blur">
              <h2 className="text-2xl font-bold tracking-tight">Experience</h2>
              <div className="mt-6 space-y-6">
                {experience.map((e) => (
                  <div key={e.role + e.org}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="font-semibold">{e.role} · <span className="text-muted-foreground">{e.org}</span></div>
                      <div className="text-xs text-muted-foreground">{e.period}</div>
                    </div>
                    <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                      {e.bullets.map((b) => (
                        <li key={b}>— {b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.05}>
              <section className="rounded-3xl border border-border bg-card/50 p-8 backdrop-blur">
                <h2 className="text-2xl font-bold tracking-tight">Skills</h2>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {skills.map((s) => (
                    <span key={s} className="rounded-full border border-border bg-background/50 px-2.5 py-0.5 text-xs text-muted-foreground">
                      {s}
                    </span>
                  ))}
                </div>
              </section>
            </Reveal>

            <Reveal delay={0.1}>
              <section className="rounded-3xl border border-border bg-card/50 p-8 backdrop-blur">
                <h2 className="text-2xl font-bold tracking-tight">Education</h2>
                <div className="mt-4 space-y-4">
                  {education.map((e) => (
                    <div key={e.school}>
                      <div className="font-semibold">{e.school}</div>
                      <div className="text-sm text-muted-foreground">{e.degree}</div>
                      <div className="text-xs text-muted-foreground">{e.period}</div>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>
          </div>
        </div>
      </Prose>
    </PageShell>
  );
}
