import { useState, useMemo } from "react";
import { Search, Clock, BarChart3, Star, Play } from "lucide-react";
import { PageHero } from "../components/layout/PageHero";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { cn } from "../utils/cn";

const categories = ["All", "Web", "Network", "Crypto", "Reverse", "Cloud", "Mobile"];

const tutorials = [
  { title: "SQL Injection Mastery", cat: "Web", level: "Beginner", time: "2h 15m", rating: 4.9, desc: "Exploit blind, time-based and union-based SQLi in a real lab." },
  { title: "Burp Suite Pro Deep Dive", cat: "Web", level: "Intermediate", time: "4h 30m", rating: 4.8, desc: "Master the most powerful web pentest toolkit, end to end." },
  { title: "Wireshark Forensics", cat: "Network", level: "Beginner", time: "1h 45m", rating: 4.7, desc: "Dissect packet captures and reconstruct attacker timelines." },
  { title: "Active Directory Pwnage", cat: "Network", level: "Advanced", time: "6h 20m", rating: 5.0, desc: "Kerberoasting, AS-REP roasting, DCSync — everything AD." },
  { title: "AES from Scratch", cat: "Crypto", level: "Intermediate", time: "3h 00m", rating: 4.6, desc: "Implement AES, then break common misuses you'll see in the wild." },
  { title: "Ghidra for Bug Hunters", cat: "Reverse", level: "Advanced", time: "5h 10m", rating: 4.9, desc: "Static & dynamic analysis to find 0-days in compiled binaries." },
  { title: "AWS IAM Misconfigurations", cat: "Cloud", level: "Intermediate", time: "2h 50m", rating: 4.8, desc: "Pivot from a leaked key to full account takeover." },
  { title: "Frida & Mobile Hooking", cat: "Mobile", level: "Intermediate", time: "3h 25m", rating: 4.7, desc: "Bypass root detection, SSL pinning, and intercept API calls." },
  { title: "XSS Polyglots", cat: "Web", level: "Advanced", time: "1h 40m", rating: 4.9, desc: "Craft payloads that fire across multiple injection contexts." },
];

const levelColor = (l: string) =>
  l === "Beginner" ? "text-emerald-300" : l === "Intermediate" ? "text-yellow-300" : "text-red-400";

export default function Tutorials() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () =>
      tutorials.filter(
        (t) =>
          (cat === "All" || t.cat === cat) &&
          (t.title.toLowerCase().includes(q.toLowerCase()) ||
            t.desc.toLowerCase().includes(q.toLowerCase()))
      ),
    [cat, q]
  );

  return (
    <div>
      <PageHero
        eyebrow="// tutorials"
        title={
          <>
            Hands-on labs. <span className="text-gradient">Real exploits</span>. Zero theory.
          </>
        }
        subtitle="Every tutorial includes a live sandboxed lab. Break it, fix it, learn it."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Search + filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-emerald-100/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search tutorials… e.g. 'sql injection'"
              className="w-full rounded-md bg-[rgba(10,20,16,0.6)] border border-[rgba(34,255,136,0.2)] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-emerald-100/40 focus:outline-none focus:border-[var(--color-neon)] focus:shadow-[0_0_18px_rgba(34,255,136,0.25)] transition"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={cn(
                  "px-3 py-1.5 text-xs font-mono rounded-md border transition-all duration-200",
                  cat === c
                    ? "bg-[var(--color-neon)] text-black border-[var(--color-neon)] shadow-[0_0_18px_rgba(34,255,136,0.45)]"
                    : "border-[rgba(34,255,136,0.2)] text-emerald-100/70 hover:border-[var(--color-neon)] hover:text-[var(--color-neon)]"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((t) => (
            <Card key={t.title} className="flex flex-col">
              <div className="flex items-center justify-between text-xs font-mono mb-3">
                <span className="px-2 py-0.5 rounded bg-[rgba(34,255,136,0.1)] text-[var(--color-neon)] border border-[rgba(34,255,136,0.2)]">
                  {t.cat}
                </span>
                <span className="flex items-center gap-1 text-yellow-300/90">
                  <Star className="h-3.5 w-3.5 fill-yellow-300/90" />
                  {t.rating}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white">{t.title}</h3>
              <p className="mt-2 text-sm text-emerald-100/60 flex-1">{t.desc}</p>
              <div className="mt-5 flex items-center justify-between text-xs text-emerald-100/50 font-mono">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {t.time}
                </span>
                <span className={cn("flex items-center gap-1", levelColor(t.level))}>
                  <BarChart3 className="h-3.5 w-3.5" /> {t.level}
                </span>
              </div>
              <Button variant="outline" size="sm" className="mt-5">
                <Play className="h-3.5 w-3.5" /> Launch Lab
              </Button>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-emerald-100/40 font-mono">
            <p>// no results — try another query</p>
          </div>
        )}
      </section>
    </div>
  );
}
