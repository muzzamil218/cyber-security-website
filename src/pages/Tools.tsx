import { Terminal, Wifi, Lock, Search, FileSearch, Bug, Cpu, Cloud, ShieldAlert, Download, ExternalLink } from "lucide-react";
import { PageHero } from "../components/layout/PageHero";
import { Card } from "../components/ui/Card";

const tools = [
  { Icon: Bug, name: "Burp Suite", cat: "Web", desc: "The de-facto web pentest proxy. Intercept, repeat, intrude." },
  { Icon: Wifi, name: "Wireshark", cat: "Network", desc: "World's foremost network protocol analyzer." },
  { Icon: Terminal, name: "Metasploit", cat: "Exploitation", desc: "Modular framework for developing & executing exploits." },
  { Icon: Search, name: "Nmap", cat: "Recon", desc: "Network discovery and security auditing scanner." },
  { Icon: Lock, name: "Hashcat", cat: "Crypto", desc: "World's fastest GPU-accelerated password cracker." },
  { Icon: FileSearch, name: "Ghidra", cat: "Reverse", desc: "NSA's open-source software reverse-engineering suite." },
  { Icon: Cpu, name: "Radare2", cat: "Reverse", desc: "UNIX-like reverse engineering framework and CLI tools." },
  { Icon: Cloud, name: "ScoutSuite", cat: "Cloud", desc: "Multi-cloud security auditing tool for AWS/GCP/Azure." },
  { Icon: ShieldAlert, name: "OWASP ZAP", cat: "Web", desc: "Free open-source web app security scanner." },
];

const categoryFilters = ["All", "Web", "Network", "Recon", "Reverse", "Crypto", "Cloud", "Exploitation"];

export default function Tools() {
  return (
    <div>
      <PageHero
        eyebrow="// arsenal"
        title={
          <>
            Your <span className="text-gradient">hacker toolkit</span>, curated.
          </>
        }
        subtitle="The exact tools we use in real engagements — with cheat-sheets, video walkthroughs and pre-configured lab VMs."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categoryFilters.map((c, i) => (
            <button
              key={c}
              className={`px-3 py-1.5 text-xs font-mono rounded-md border transition-all ${
                i === 0
                  ? "bg-[var(--color-neon)] text-black border-[var(--color-neon)] shadow-[0_0_15px_rgba(34,255,136,0.4)]"
                  : "border-[rgba(34,255,136,0.2)] text-emerald-100/70 hover:border-[var(--color-neon)] hover:text-[var(--color-neon)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map(({ Icon, name, cat, desc }) => (
            <Card key={name} className="group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[rgba(34,255,136,0.25)] bg-gradient-to-br from-[rgba(34,255,136,0.15)] to-transparent">
                  <Icon className="h-6 w-6 text-[var(--color-neon)]" />
                </div>
                <span className="text-xs font-mono text-emerald-100/50 px-2 py-0.5 rounded border border-[rgba(34,255,136,0.15)]">
                  {cat}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white">{name}</h3>
              <p className="mt-2 text-sm text-emerald-100/60">{desc}</p>
              <div className="mt-5 flex gap-2">
                <button className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-1.5 text-xs font-mono rounded-md border border-[rgba(34,255,136,0.3)] text-[var(--color-neon)] hover:bg-[rgba(34,255,136,0.08)] hover:border-[var(--color-neon)] transition">
                  <Download className="h-3.5 w-3.5" /> Install Guide
                </button>
                <button className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-1.5 text-xs font-mono rounded-md text-emerald-100/70 hover:text-[var(--color-neon)] transition">
                  <ExternalLink className="h-3.5 w-3.5" /> Cheat-sheet
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Web tool: hash generator demo */}
        <div className="mt-16">
          <Card className="bg-gradient-to-br from-[rgba(34,255,136,0.06)] to-transparent">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-[var(--color-neon)] mb-2">// in_browser_tool</div>
                <h3 className="text-2xl font-bold text-white">Quick Hash Calculator</h3>
                <p className="mt-2 text-sm text-emerald-100/60">
                  Generate MD5, SHA-1, SHA-256 in your browser. No data sent.
                </p>
              </div>
              <input
                type="text"
                placeholder="Enter text to hash..."
                className="w-full md:w-80 rounded-md bg-[rgba(2,8,5,0.6)] border border-[rgba(34,255,136,0.2)] px-4 py-2.5 text-sm font-mono text-white placeholder:text-emerald-100/40 focus:outline-none focus:border-[var(--color-neon)] transition"
              />
            </div>
            <div className="mt-5 grid sm:grid-cols-3 gap-3 font-mono text-xs">
              {["MD5", "SHA-1", "SHA-256"].map((a) => (
                <div key={a} className="rounded-md bg-[rgba(2,8,5,0.6)] border border-[rgba(34,255,136,0.1)] p-3">
                  <div className="text-[var(--color-neon)] mb-1">{a}</div>
                  <div className="truncate text-emerald-100/40">— enter text —</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
