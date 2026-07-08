import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/portfolio/PageShell";
import { Reveal } from "@/components/portfolio/Section";
import { Atom, Brain, Cpu, Eye, Code2, GraduationCap, Users, Download, Image as ImageIcon } from "lucide-react";

export const Route = createFileRoute("/teaching")({
  component: TeachingPage,
  head: () => ({
    meta: [
      { title: "Teaching — Adam Logman" },
      {
        name: "description",
        content:
          "Teaching Physics, AI, machine learning, computer vision, and Python — bootcamps, workshops, mentorship, and educational content.",
      },
      { property: "og:title", content: "Teaching — Adam Logman" },
      { property: "og:description", content: "Physics, AI, ML, CV, and Python — workshops, bootcamps, mentorship." },
      { property: "og:url", content: "/teaching" },
    ],
    links: [{ rel: "canonical", href: "/teaching" }],
  }),
});

const subjects = [
  { icon: Atom, title: "Physics", body: "Cambridge Lower Secondary & IGCSE — mechanics, waves, electricity, modern physics." },
  { icon: Brain, title: "Artificial Intelligence", body: "Foundations of AI, LLMs, agents, and responsible deployment." },
  { icon: Cpu, title: "Machine Learning", body: "From regression and trees to deep learning and evaluation." },
  { icon: Eye, title: "Computer Vision", body: "Image processing, CNNs, object detection, and applied CV projects." },
  { icon: Code2, title: "Python", body: "From first script to production-grade code, testing, and packaging." },
];

const formats = [
  { icon: GraduationCap, title: "Bootcamps", body: "Multi-week, project-driven cohorts that ship real ML projects." },
  { icon: Users, title: "Workshops", body: "Hands-on 2–4 hour sessions at universities, GDG chapters, and events." },
  { icon: Users, title: "Mentorship", body: "1:1 mentoring for students, career switchers, and early engineers." },
  { icon: Code2, title: "Educational content", body: "Notebooks, articles, and open resources for self-guided learners." },
];

const gallery = [
  { label: "AI Bootcamp — Cohort 3" },
  { label: "GDG Build with AI" },
  { label: "IGCSE Physics revision" },
  { label: "Hackathon mentorship" },
  { label: "Python workshop" },
  { label: "Community study jam" },
];

function TeachingPage() {
  return (
    <PageShell
      eyebrow="Teaching"
      title={<>Teaching is my <span className="gradient-text">craft</span>.</>}
      description="From Cambridge Physics classrooms to AI bootcamps — I believe great teachers turn hard ideas into simple, memorable, and useful ones."
    >
      <Prose>
        {/* Subjects */}
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What I teach.</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.04}>
              <div className="h-full rounded-2xl border border-border bg-card/50 p-6 backdrop-blur">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Formats */}
        <div className="mt-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How I teach.</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {formats.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.04}>
                <div className="h-full rounded-2xl border border-border bg-card/50 p-6 backdrop-blur">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div className="mt-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-electric/10 to-purple-accent/10 p-8 backdrop-blur sm:p-10">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Teaching resources</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Downloadable notes, worksheets, and notebooks will appear here. Add your own PDFs
                and notebooks over time — placeholders are ready to swap in.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {["Physics — IGCSE revision pack", "Intro to ML — notebook", "Python — starter kit"].map((r) => (
                  <div key={r} className="flex items-center justify-between rounded-xl border border-border bg-background/40 p-4 backdrop-blur">
                    <div className="text-sm">{r}</div>
                    <button className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1 text-xs text-muted-foreground hover:bg-accent">
                      <Download className="h-3.5 w-3.5" /> Soon
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Gallery */}
        <div className="mt-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Workshops & classrooms.</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, i) => (
              <Reveal key={g.label} delay={i * 0.04}>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-electric/20 via-purple-accent/15 to-cyan-accent/20">
                  <div className="absolute inset-0 grid-bg opacity-40" />
                  <div className="absolute inset-0 grid place-items-center text-muted-foreground">
                    <ImageIcon className="h-8 w-8 opacity-60" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-4">
                    <div className="text-sm font-medium">{g.label}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Prose>
    </PageShell>
  );
}
