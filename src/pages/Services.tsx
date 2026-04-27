import { Check, Bug, Shield, Users, Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { PageHero } from "../components/layout/PageHero";
import { Card, SectionTitle } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

const services = [
  {
    Icon: GraduationCap,
    title: "Self-Paced Learning",
    desc: "Bite-sized labs, video walkthroughs, and adaptive quizzes you can take anytime.",
    features: ["500+ labs", "Adaptive paths", "Mobile-friendly"],
  },
  {
    Icon: Users,
    title: "Live Bootcamps",
    desc: "12-week intensive cohorts with daily mentorship from senior pentesters.",
    features: ["Live instruction", "1:1 mentorship", "Job placement"],
  },
  {
    Icon: Briefcase,
    title: "Enterprise Training",
    desc: "Onboard your security team with custom learning paths and SSO integration.",
    features: ["Custom curriculum", "SSO + SCIM", "Team analytics"],
  },
  {
    Icon: Bug,
    title: "Bug Bounty Coaching",
    desc: "Weekly hunts with experienced bounty hunters. From recon to report.",
    features: ["Live recon sessions", "Report templates", "Weekly hunts"],
  },
  {
    Icon: Shield,
    title: "Defensive Ops",
    desc: "SOC analyst training, threat hunting drills and DFIR simulations.",
    features: ["SIEM labs", "Hunt playbooks", "Tabletop exercises"],
  },
  {
    Icon: Sparkles,
    title: "Certification Prep",
    desc: "Structured prep for OSCP, CEH, eJPT, CRTP and CISSP exams.",
    features: ["Mock exams", "Flashcards", "Pass guarantee"],
  },
];

const tiers = [
  {
    name: "Recruit",
    price: "Free",
    desc: "For curious learners getting started.",
    features: ["20 labs", "Community forum", "Weekly newsletter", "Basic CTFs"],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Operator",
    price: "$29",
    period: "/mo",
    desc: "Most popular for serious students.",
    features: [
      "All 500+ labs",
      "Live bootcamps",
      "Cert prep tracks",
      "Discord access",
      "Lab progress sync",
    ],
    cta: "Go Operator",
    highlighted: true,
  },
  {
    name: "Black Team",
    price: "Custom",
    desc: "For companies and security teams.",
    features: [
      "Custom curriculum",
      "SSO + SCIM",
      "Team dashboards",
      "Dedicated CSM",
      "Private CTFs",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export default function Services() {
  return (
    <div>
      <PageHero
        eyebrow="// services"
        title={
          <>
            Training programs for every <span className="text-gradient">attack surface</span>.
          </>
        }
        subtitle="Whether you're a curious beginner or a Fortune 500 CISO, we have a path for you."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ Icon, title, desc, features }) => (
            <Card key={title}>
              <Icon className="h-8 w-8 text-[var(--color-neon)] mb-4" />
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm text-emerald-100/60">{desc}</p>
              <ul className="mt-4 space-y-2">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-emerald-100/70">
                    <Check className="h-4 w-4 text-[var(--color-neon)]" />
                    {f}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <SectionTitle
          center
          eyebrow="Pricing"
          title="Simple plans. Serious value."
        />
        <div className="grid md:grid-cols-3 gap-5">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative rounded-2xl p-8 border backdrop-blur-md transition-all duration-300 ${
                t.highlighted
                  ? "border-[var(--color-neon)] bg-gradient-to-b from-[rgba(34,255,136,0.1)] to-[rgba(2,8,5,0.6)] shadow-[0_0_40px_rgba(34,255,136,0.2)] scale-[1.02]"
                  : "border-[rgba(34,255,136,0.15)] bg-[rgba(10,20,16,0.5)] hover:border-[rgba(34,255,136,0.4)]"
              }`}
            >
              {t.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--color-neon)] text-black text-xs font-bold px-3 py-1 shadow-[0_0_18px_rgba(34,255,136,0.6)]">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-xl font-bold text-white">{t.name}</h3>
              <p className="text-sm text-emerald-100/60 mt-1">{t.desc}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">{t.price}</span>
                {t.period && <span className="text-sm text-emerald-100/50">{t.period}</span>}
              </div>
              <ul className="mt-6 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-emerald-100/75">
                    <Check className="h-4 w-4 text-[var(--color-neon)]" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                as="link"
                to={t.name === "Black Team" ? "/contact" : "/signup"}
                variant={t.highlighted ? "primary" : "outline"}
                className="w-full mt-7"
              >
                {t.cta}
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
