import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/portfolio/PageShell";
import { Reveal } from "@/components/portfolio/Section";
import { Users, Mic, Handshake, Rocket, Cpu, Presentation, GraduationCap, Sparkles } from "lucide-react";

export const Route = createFileRoute("/leadership")({
  component: LeadershipPage,
  head: () => ({
    meta: [
      { title: "Leadership & Community — Adam Logman" },
      {
        name: "description",
        content:
          "Leading Google Developer Groups on Campus, University of Khartoum — bootcamps, hackathons, Build-with-AI events, and mentorship across the African tech community.",
      },
      { property: "og:title", content: "Leadership & Community — Adam Logman" },
      { property: "og:description", content: "GDG on Campus leadership, events, and mentorship." },
      { property: "og:url", content: "/leadership" },
    ],
    links: [{ rel: "canonical", href: "/leadership" }],
  }),
});

const pillars = [
  { icon: Users, title: "Community Building", body: "Growing an inclusive campus tech community that welcomes beginners and experts alike." },
  { icon: Handshake, title: "Volunteer Recruitment", body: "Finding, onboarding, and empowering student volunteers to run programs." },
  { icon: Presentation, title: "Event Organization", body: "Planning workshops, meetups, hackathons, and Build-with-AI events end-to-end." },
  { icon: Rocket, title: "Partnerships", body: "Working with Google, universities, and industry partners for sustainable impact." },
  { icon: Cpu, title: "Technical Workshops", body: "Hands-on sessions on ML, cloud, GenAI, Android, and web technologies." },
  { icon: Mic, title: "Public Speaking", body: "Sharing talks on AI, career, and community at conferences and campuses." },
  { icon: GraduationCap, title: "Mentoring", body: "1:1 mentorship for students entering AI, data science, and open-source." },
  { icon: Sparkles, title: "AI Bootcamps", body: "Multi-week bootcamps taking students from Python to shipping ML projects." },
];

const timeline = [
  { year: "2022", title: "Joined GDG on Campus, University of Khartoum", body: "Started as a technical contributor supporting workshops and study jams." },
  { year: "2023", title: "Technical Lead", body: "Led curriculum for Android, ML, and web workshops; recruited mentors." },
  { year: "2023", title: "First AI Bootcamp", body: "Ran a multi-week bootcamp training students from Python to ML deployment." },
  { year: "2024", title: "Build with AI", body: "Organized the campus Build-with-AI series across Gemini and Google AI." },
  { year: "2024", title: "Hackathons & partnerships", body: "Coordinated student hackathons with industry mentorship and prizes." },
  { year: "2025", title: "Chapter Lead", body: "Leading strategy, partnerships, and next-generation volunteer development." },
];

function LeadershipPage() {
  return (
    <PageShell
      eyebrow="Leadership & Community"
      title={<>Building the <span className="gradient-text">next</span> generation.</>}
      description="Chapter Lead — Google Developer Groups on Campus, University of Khartoum. Building spaces where students learn, ship, and mentor each other."
    >
      <Prose>
        {/* GDG spotlight */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-electric/10 via-purple-accent/10 to-cyan-accent/10 p-8 backdrop-blur sm:p-12">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                  GDG on Campus · University of Khartoum
                </div>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  Chapter Lead <span className="text-muted-foreground">(former Technical Lead)</span>
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                  I lead our Google Developer Groups on Campus chapter — turning curiosity about
                  Google technologies into shipped projects, real skills, and a network that opens
                  doors. Our chapter runs bootcamps, Build-with-AI events, hackathons, workshops
                  on Gemini, Android, Cloud, and Web, and mentorship programs for students entering
                  tech.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { k: "500+", v: "Students trained" },
                  { k: "40+", v: "Events organized" },
                  { k: "20+", v: "Volunteer mentors" },
                  { k: "3+", v: "Years leading" },
                ].map((s) => (
                  <div key={s.v} className="rounded-2xl border border-border bg-background/40 p-4 backdrop-blur">
                    <div className="font-display text-2xl font-bold gradient-text">{s.k}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Pillars */}
        <div className="mt-20">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How I lead.</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.04}>
                <div className="h-full rounded-2xl border border-border bg-card/50 p-6 backdrop-blur">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Animated timeline */}
        <div className="mt-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Milestones.</h2>
          </Reveal>
          <div className="relative mt-10">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-electric via-purple-accent to-transparent" />
            <div className="space-y-6">
              {timeline.map((t, i) => (
                <Reveal key={t.title} delay={i * 0.05}>
                  <div className="relative pl-12">
                    <div className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-background bg-electric shadow-[0_0_0_4px_rgba(59,130,246,0.15)]" />
                    <div className="rounded-2xl border border-border bg-card/50 p-5 backdrop-blur">
                      <div className="text-xs uppercase tracking-wider text-electric">{t.year}</div>
                      <div className="mt-1 font-semibold">{t.title}</div>
                      <p className="mt-1 text-sm text-muted-foreground">{t.body}</p>
                    </div>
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
