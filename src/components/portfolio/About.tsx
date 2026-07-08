import { Section, Reveal } from "./Section";
import { Brain, Users, Code2, Sparkles } from "lucide-react";
import portrait from "@/assets/portrait.png.asset.json";

const pillars = [
  { icon: Brain, title: "AI Systems", text: "Scalable ML pipelines, model optimization, and production deployment." },
  { icon: Code2, title: "Applied Research", text: "Computer vision, NLP, RAG systems, and LLM evaluation." },
  { icon: Users, title: "Community", text: "GDG lead, mentor, and open-source contributor." },
  { icon: Sparkles, title: "Impact", text: "Solving real-world problems with data and machine learning." },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={<>Building AI that <span className="gradient-text">ships</span>.</>}
    >
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              I'm an AI Engineer and Data Scientist passionate about turning research into
              products. My work spans <span className="text-foreground">computer vision</span>,{" "}
              <span className="text-foreground">NLP</span>, and{" "}
              <span className="text-foreground">retrieval-augmented generation</span> — with a
              focus on scalable systems that solve real-world problems.
            </p>
            <p>
              I've built ML pipelines predicting PM2.5 from satellite imagery for air quality
              monitoring, and enterprise-grade AI agents with prompt engineering and LLM
              evaluation frameworks.
            </p>
            <p>
              Outside of building, I lead the Google Developer Group on Campus, mentor
              aspiring engineers, and organize AI bootcamps — because great AI comes from
              great communities.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-electric/40 via-purple-accent/20 to-cyan-accent/30 blur-2xl" />
            <div className="glass overflow-hidden rounded-3xl p-1.5 shadow-[0_30px_80px_-30px_rgba(59,130,246,0.5)]">
              <div className="relative aspect-square overflow-hidden rounded-[calc(theme(borderRadius.3xl)-6px)] bg-gradient-to-br from-electric/20 via-purple-accent/10 to-cyan-accent/20 grid-bg">
                <img
                  src={portrait.url}
                  alt="Adam Logman portrait"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                    Kigali, Rwanda
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05}>
            <div className="group h-full rounded-2xl border border-border bg-card/50 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:border-electric/50">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
