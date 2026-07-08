import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/portfolio/PageShell";
import { Reveal } from "@/components/portfolio/Section";
import { Brain, GraduationCap, Users, Compass, Target, Sparkles, Heart } from "lucide-react";
import portrait from "@/assets/portrait.png.asset.json";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — Adam Logman" },
      {
        name: "description",
        content:
          "The story, values, and career journey of Adam Logman — from physics classrooms to AI engineering, data science, and leading tech communities.",
      },
      { property: "og:title", content: "About Adam Logman" },
      { property: "og:description", content: "Story, values, and career journey." },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

const passions = [
  { icon: Brain, title: "Artificial Intelligence", body: "Designing systems that reason, retrieve, and adapt — from RAG pipelines to autonomous agents." },
  { icon: Sparkles, title: "Data Science", body: "Turning messy real-world data into decisions, forecasts, and products that matter." },
  { icon: GraduationCap, title: "Education & Teaching", body: "Making difficult concepts feel simple — for students, engineers, and communities." },
  { icon: Users, title: "Leadership & Community", body: "Building spaces where builders, learners, and mentors grow together." },
];

const values = [
  { title: "Rigor", body: "Ship measured, evaluated, reproducible work." },
  { title: "Empathy", body: "Design for the humans behind every dataset." },
  { title: "Curiosity", body: "Ask better questions before writing more code." },
  { title: "Impact", body: "Prefer real-world outcomes over vanity metrics." },
];

const timeline = [
  { year: "2019", title: "Physics educator", body: "Started teaching Cambridge Lower Secondary and IGCSE Physics." },
  { year: "2021", title: "Entered data science", body: "First Kaggle & Zindi competitions. Fell in love with modeling." },
  { year: "2022", title: "Community leadership", body: "Joined GDG on Campus, University of Khartoum as Technical Lead." },
  { year: "2023", title: "AI Agent Intern @ NeuralSeek", body: "Enterprise LLM apps, RAG, evaluation, and workflow automation." },
  { year: "2024", title: "Data Scientist @ AirQo", body: "Air-quality forecasting at continental scale." },
  { year: "2025", title: "GDG Chapter Lead", body: "Leading bootcamps, Build-with-AI events, and hackathons." },
];

function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title={<>My <span className="gradient-text">story</span>.</>}
      description="AI Engineer, Data Scientist, educator, and community leader — building at the intersection of technology, teaching, and impact."
    >
      <Prose>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <Reveal>
            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-electric/30 to-purple-accent/30 blur-3xl opacity-60" />
              <div className="glass overflow-hidden rounded-3xl p-2">
                <img
                  src={portrait.url}
                  alt="Adam Logman portrait"
                  className="h-full w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                I'm <span className="text-foreground">Adam Logman</span> — an AI Engineer and Data
                Scientist based in Kigali, working across machine learning, computer vision, NLP,
                and RAG systems.
              </p>
              <p>
                My path didn't start in a lab. It started in a Physics classroom, where I learned
                that the hardest ideas become simple with the right explanation, the right patience,
                and the right question. That instinct became the through-line of my career.
              </p>
              <p>
                Today I ship AI systems for real environments — air quality forecasting, enterprise
                agents, vision models for agriculture — and I lead the Google Developer Groups on
                Campus at the University of Khartoum, where I train the next wave of African AI
                builders.
              </p>
              <p>
                Alongside the engineering, I still teach. I run bootcamps, mentor students, and
                write about ML and AI. Because software eats the world — but educators shape who
                gets to build it.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Passions */}
        <div className="mt-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What drives me.</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {passions.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-border bg-card/50 p-6 backdrop-blur">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Leadership philosophy */}
        <div className="mt-24 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-electric/10 to-purple-accent/10 p-8 backdrop-blur">
              <Compass className="h-6 w-6 text-electric" />
              <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                Leadership philosophy
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Leadership isn't a title — it's a service. I lead by removing friction: creating
                room for volunteers to try, fail, and try again. I optimize for compounding
                communities where mentorship, opportunity, and craft feed each other over years,
                not events.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-purple-accent/10 to-cyan-accent/10 p-8 backdrop-blur">
              <Target className="h-6 w-6 text-electric" />
              <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                Career goals
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                To design AI systems that measurably improve life on the African continent —
                education, health, agriculture, climate — while training the engineers, teachers,
                and founders who will keep building long after any one project ends.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Values */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-electric" />
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Personal values.</h2>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-border bg-card/50 p-6 backdrop-blur">
                  <div className="text-sm font-semibold text-electric">{v.title}</div>
                  <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Professional timeline.
            </h2>
          </Reveal>
          <div className="relative mt-10">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-electric via-purple-accent to-transparent sm:left-1/2" />
            <div className="space-y-8">
              {timeline.map((t, i) => (
                <Reveal key={t.year + t.title} delay={i * 0.04}>
                  <div className={`relative grid gap-6 sm:grid-cols-2 ${i % 2 ? "sm:[&>*:first-child]:col-start-2" : ""}`}>
                    <div className="pl-12 sm:pl-0 sm:pr-10 sm:text-right">
                      <div className="text-xs uppercase tracking-wider text-electric">{t.year}</div>
                      <div className="mt-1 text-lg font-semibold">{t.title}</div>
                      <p className="mt-1 text-sm text-muted-foreground">{t.body}</p>
                    </div>
                    <div className="hidden sm:block" />
                    <div className="absolute left-4 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-background bg-electric sm:left-1/2" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Prose>
    </PageShell>
  );
}
