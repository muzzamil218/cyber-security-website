import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Terminal,
  Bug,
  Network,
  Lock,
  Cpu,
  Zap,
  ArrowRight,
  Eye,
  Server,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card, SectionTitle } from "../components/ui/Card";
import { Link } from "react-router-dom";

const TerminalIntro: React.FC = () => {
  const lines = [
    { p: "$ ", t: "ssh student@nullbyte.academy", c: "text-emerald-100/90" },
    { p: "", t: "Welcome to nullByte_ — Ethical Hacking Lab v4.2", c: "text-emerald-100/60" },
    { p: "$ ", t: "load module --pentest --web", c: "text-emerald-100/90" },
    { p: "", t: "[OK] 14 labs unlocked. Streak: 12 days 🔥", c: "text-[var(--color-neon)]" },
    { p: "$ ", t: "begin training()", c: "text-emerald-100/90" },
  ];
  const [shown, setShown] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setShown(lines.slice(0, i).map((l) => l.p + l.t));
      if (i >= lines.length) {
        clearInterval(id);
        setDone(true);
      }
    }, 700);
    return () => clearInterval(id);
    // eslint-disable-next-line
  }, []);

  return (
    <div className="relative rounded-xl border border-[rgba(34,255,136,0.25)] bg-[rgba(2,8,5,0.85)] backdrop-blur-md overflow-hidden neon-border">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[rgba(34,255,136,0.15)] bg-[rgba(0,0,0,0.4)]">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-neon)]" />
        <span className="ml-3 font-mono text-xs text-emerald-100/40">
          ~/nullbyte/lab — zsh
        </span>
      </div>
      <div className="p-5 font-mono text-sm leading-relaxed min-h-[220px]">
        {shown.map((_line, i) => {
          const meta = lines[i];
          return (
            <div key={i} className={meta?.c}>
              {meta?.p && <span className="text-[var(--color-neon)]">{meta.p}</span>}
              {meta?.t}
            </div>
          );
        })}
        {done && (
          <div className="text-[var(--color-neon)] terminal-caret">
            <span className="text-[var(--color-neon)]">$ </span>
          </div>
        )}
      </div>
    </div>
  );
};

const Stat: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <div className="text-center">
    <div className="text-3xl md:text-4xl font-bold text-gradient">{value}</div>
    <div className="mt-1 text-xs uppercase tracking-widest text-emerald-100/50">
      {label}
    </div>
  </div>
);

const features = [
  { Icon: Bug, title: "Live Pentest Labs", desc: "Sandboxed environments to safely exploit real vulnerabilities — XSS, SQLi, RCE." },
  { Icon: Network, title: "Network Forensics", desc: "Capture, dissect and analyze packets with Wireshark, tcpdump and Zeek." },
  { Icon: Lock, title: "Cryptography 101→999", desc: "From symmetric ciphers to lattice-based post-quantum schemes." },
  { Icon: Cpu, title: "Reverse Engineering", desc: "Disassemble binaries with Ghidra & Radare2 in our cloud workstations." },
  { Icon: Server, title: "Red vs Blue Sims", desc: "Team CTFs with rotating attack/defense roles. Earn Elo. Climb the board." },
  { Icon: Eye, title: "OSINT Tracking", desc: "Master open-source intelligence: maltego, recon-ng, social engineering." },
];

const tracks = [
  { title: "Web Application Security", level: "Beginner → Advanced", hours: "42h", color: "from-emerald-400/20" },
  { title: "Offensive Security (OSCP Path)", level: "Intermediate", hours: "120h", color: "from-green-500/20" },
  { title: "Cloud & Container Security", level: "Intermediate", hours: "36h", color: "from-teal-400/20" },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--color-neon)]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(34,255,136,0.3)] bg-[rgba(34,255,136,0.05)] px-3 py-1 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-neon)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-neon)]" />
                </span>
                <span className="text-xs font-mono text-[var(--color-neon)]">
                  v4.2 — 12,408 hackers training right now
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-white">
                Train like an{" "}
                <span className="text-gradient glow-text">attacker</span>.
                <br />
                Defend like a{" "}
                <span className="text-gradient glow-text">guardian</span>.
              </h1>

              <p className="mt-6 text-lg text-emerald-100/65 max-w-xl leading-relaxed">
                NullByte is a hands-on cybersecurity academy built for the next
                generation of ethical hackers. Hack real systems in safe labs,
                earn certifications, and join a global red-team community.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button as="link" to="/signup" size="lg">
                  Start Hacking Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as="link" to="/tutorials" variant="outline" size="lg">
                  <Terminal className="h-4 w-4" />
                  Browse Labs
                </Button>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
                <Stat value="500+" label="Labs" />
                <Stat value="120k" label="Hackers" />
                <Stat value="98%" label="Pass Rate" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="float"
            >
              <TerminalIntro />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted by */}
      <section className="border-y border-[rgba(34,255,136,0.1)] bg-[rgba(2,8,5,0.4)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-emerald-100/40 mb-6">
            Trusted by security teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 opacity-60">
            {["DEFCONIX", "BLACKVAULT", "CIPHER.io", "PHANTOM-SEC", "ZER0DAY", "OBSIDIAN"].map(
              (b) => (
                <span
                  key={b}
                  className="font-mono text-sm tracking-widest text-emerald-100/50 hover:text-[var(--color-neon)] transition"
                >
                  {b}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <SectionTitle
          eyebrow="Curriculum"
          title={
            <>
              Everything you need to think,{" "}
              <span className="text-gradient">attack</span> and defend.
            </>
          }
          subtitle="Six pillars of modern offensive security — built by practitioners with decades of red-team experience."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <Card>
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[rgba(34,255,136,0.08)] border border-[rgba(34,255,136,0.25)] mb-4">
                  <Icon className="h-5 w-5 text-[var(--color-neon)]" />
                </div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm text-emerald-100/60 leading-relaxed">
                  {desc}
                </p>
                <Link
                  to="/tutorials"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-mono text-[var(--color-neon)] opacity-0 group-hover:opacity-100 transition"
                >
                  explore module → 
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tracks */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <SectionTitle
          eyebrow="Learning Tracks"
          title="Structured paths, real outcomes."
        />
        <div className="grid md:grid-cols-3 gap-5">
          {tracks.map((t, i) => (
            <Card key={t.title} className={`overflow-hidden bg-gradient-to-br ${t.color} via-transparent to-transparent`}>
              <div className="font-mono text-xs text-[var(--color-neon)] mb-2">
                TRACK_0{i + 1}
              </div>
              <h3 className="text-xl font-bold text-white">{t.title}</h3>
              <div className="mt-4 flex items-center justify-between text-xs text-emerald-100/50 font-mono">
                <span>{t.level}</span>
                <span>{t.hours}</span>
              </div>
              <div className="mt-4 h-1 rounded-full bg-[rgba(34,255,136,0.08)] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[var(--color-neon)] to-emerald-400 shadow-[0_0_10px_rgba(34,255,136,0.6)]"
                  style={{ width: `${30 + i * 25}%` }}
                />
              </div>
              <Button as="link" to="/services" variant="outline" size="sm" className="mt-5 w-full">
                Enroll Now
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="relative overflow-hidden rounded-2xl border border-[rgba(34,255,136,0.25)] bg-gradient-to-br from-[rgba(34,255,136,0.08)] via-[rgba(2,8,5,0.6)] to-[rgba(2,8,5,0.6)] p-10 md:p-16 neon-border">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-[var(--color-neon)]/10 rounded-full blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <ShieldCheck className="h-10 w-10 text-[var(--color-neon)] mb-4" />
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                Ready to take the keyboard?
              </h3>
              <p className="mt-3 text-emerald-100/60 max-w-md">
                Join 120,000+ ethical hackers leveling up their skills. First lab is on us.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:justify-end gap-3">
              <Button as="link" to="/signup" size="lg">
                <Zap className="h-4 w-4" />
                Create Free Account
              </Button>
              <Button as="link" to="/contact" variant="outline" size="lg">
                Talk to Sales
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
