import { Section, Reveal } from "./Section";
import { Briefcase } from "lucide-react";

const items = [
  {
    role: "Data Scientist",
    company: "AirQo",
    period: "2024 — Present",
    bullets: [
      "Built scalable ML pipelines for PM2.5 air quality prediction",
      "Integrated satellite data for environmental monitoring",
      "Developed data visualization dashboards for stakeholders",
      "Optimized models for latency and accuracy in production",
    ],
    tags: ["Python", "PyTorch", "MLflow", "Satellite Data"],
  },
  {
    role: "AI Agent Intern",
    company: "NeuralSeek",
    period: "2024",
    bullets: [
      "Designed enterprise AI agents with workflow automation",
      "Engineered prompts and RAG pipelines for LLM applications",
      "Built LLM evaluation frameworks for production reliability",
      "Delivered enterprise integrations with measurable ROI",
    ],
    tags: ["LLMs", "RAG", "Prompt Engineering", "Agents"],
  },
];

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={<>Where I've <span className="gradient-text">built</span>.</>}
    >
      <div className="relative">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-electric/50 via-border to-transparent sm:left-6" />
        <div className="space-y-8">
          {items.map((it, i) => (
            <Reveal key={it.company} delay={i * 0.05}>
              <div className="relative pl-12 sm:pl-16">
                <div className="absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-xl border border-border bg-card sm:h-12 sm:w-12">
                  <Briefcase className="h-4 w-4 text-electric sm:h-5 sm:w-5" />
                </div>
                <div className="group rounded-2xl border border-border bg-card/50 p-6 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-electric/50 hover:shadow-xl hover:shadow-electric/5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-semibold">{it.role}</h3>
                      <p className="text-sm text-electric">{it.company}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{it.period}</span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {it.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-electric" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {it.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-background/50 px-2.5 py-0.5 text-xs text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
