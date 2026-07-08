import { Section, Reveal } from "./Section";
import { Mail, Linkedin, Github, MapPin, ArrowUpRight } from "lucide-react";

const channels = [
  { icon: Mail, label: "Email", value: "adamlogman@yahoo.com", href: "mailto:adamlogman@yahoo.com" },
  { icon: Linkedin, label: "LinkedIn", value: "/in/adamlogman", href: "https://linkedin.com/" },
  { icon: Github, label: "GitHub", value: "@adamlogman", href: "https://github.com/" },
  { icon: MapPin, label: "Location", value: "Kigali, Rwanda", href: "#" },
];

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let's <span className="gradient-text">build</span> something.</>}
      description="Open to AI engineering roles, research collaborations, and speaking opportunities."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-electric/10 via-purple-accent/10 to-cyan-accent/10 p-8 backdrop-blur">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="relative">
              <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Have a project in mind?
              </h3>
              <p className="mt-3 max-w-md text-muted-foreground">
                I'd love to hear about it. Drop me a note and I'll get back within a day.
              </p>
              <a
                href="mailto:adamlogman@yahoo.com"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
              >
                <Mail className="h-4 w-4" />
                Send me an email
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid gap-3 sm:grid-cols-2">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:border-electric/50"
              >
                <div className="flex items-start justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric/20 to-purple-accent/20 text-electric">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <div className="mt-4 text-xs uppercase tracking-wider text-muted-foreground">
                  {c.label}
                </div>
                <div className="mt-0.5 truncate text-sm font-medium">{c.value}</div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
