import { motion } from "framer-motion";
import { Target, Users, Award, Globe2, Shield, Heart } from "lucide-react";
import { PageHero } from "../components/layout/PageHero";
import { Card, SectionTitle } from "../components/ui/Card";

const values = [
  { Icon: Shield, title: "Ethics First", desc: "Every technique we teach is paired with responsible disclosure principles." },
  { Icon: Target, title: "Hands-On Always", desc: "No fluff lectures. You learn by breaking things in our isolated labs." },
  { Icon: Heart, title: "Community-Driven", desc: "Mentorship, study groups and CTF teams powered by 120k+ members." },
  { Icon: Globe2, title: "Globally Recognized", desc: "Certifications acknowledged by Fortune 500 security teams worldwide." },
];

const team = [
  { name: "Aria Chen", role: "Founder, ex-NSA", initials: "AC" },
  { name: "Marcus Vega", role: "Head of Red Team", initials: "MV" },
  { name: "Priya Shah", role: "Lead Curriculum, OSCE³", initials: "PS" },
  { name: "Daniel Okafor", role: "Cloud Security Director", initials: "DO" },
];

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow="// our_mission"
        title={
          <>
            Building the next generation of <span className="text-gradient">ethical hackers</span>.
          </>
        }
        subtitle="We believe security is a craft. NullByte was founded by practitioners who got tired of theoretical courses — so we built the academy we wished existed."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionTitle eyebrow="Our Story" title="From a Discord server to a global academy." />
            <div className="space-y-4 text-emerald-100/65 leading-relaxed">
              <p>
                NullByte started in 2019 as a small Discord channel where a handful
                of CTF players exchanged write-ups. Within a year, it grew to 50,000
                members. Today, it's a fully accredited security education
                platform.
              </p>
              <p>
                Our instructors are working red-teamers, bug-bounty hunters, and
                incident responders — not full-time educators. Every lab is built
                from real engagements (sanitized, of course).
              </p>
              <p>
                We're committed to making elite security training accessible to
                anyone with curiosity and a keyboard.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { v: "120k+", l: "Members" },
              { v: "500+", l: "Hands-on Labs" },
              { v: "47", l: "Countries" },
              { v: "98%", l: "Cert Pass Rate" },
            ].map((s) => (
              <Card key={s.l} className="text-center">
                <div className="text-4xl font-bold text-gradient">{s.v}</div>
                <div className="mt-2 text-xs uppercase tracking-widest text-emerald-100/50">
                  {s.l}
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <SectionTitle
          center
          eyebrow="Core Values"
          title="What we stand for."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map(({ Icon, title, desc }) => (
            <Card key={title}>
              <Icon className="h-8 w-8 text-[var(--color-neon)] mb-4" />
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm text-emerald-100/60">{desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <SectionTitle
          center
          eyebrow="Leadership"
          title="Hackers running the show."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="text-center">
                <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-[var(--color-neon)] to-emerald-700 flex items-center justify-center text-2xl font-bold text-black mb-4 shadow-[0_0_25px_rgba(34,255,136,0.4)]">
                  {m.initials}
                </div>
                <h4 className="font-semibold text-white">{m.name}</h4>
                <p className="text-sm text-emerald-100/60 mt-1">{m.role}</p>
                <div className="mt-4 flex justify-center gap-3 text-xs text-[var(--color-neon)] font-mono">
                  <Users className="h-3.5 w-3.5" />
                  <Award className="h-3.5 w-3.5" />
                  <Shield className="h-3.5 w-3.5" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
