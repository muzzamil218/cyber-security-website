import { Calendar, ArrowRight, Tag } from "lucide-react";
import { PageHero } from "../components/layout/PageHero";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

const posts = [
  {
    title: "How we exploited a CVE-2024-XXXXX in a Fortune 500 SaaS",
    excerpt: "A blow-by-blow account of a real engagement: from subdomain enumeration to RCE in 72 hours. Includes the exact commands.",
    tag: "Pentest",
    date: "Mar 18, 2026",
    read: "12 min",
    feat: true,
  },
  {
    title: "The new face of social engineering in 2026",
    excerpt: "Voice cloning + LLM phishing kits are here. Here's how blue teams are adapting.",
    tag: "Threat Intel",
    date: "Mar 11, 2026",
    read: "7 min",
  },
  {
    title: "Kubernetes attack paths you keep missing",
    excerpt: "Six container escape techniques every cloud pentester should have memorized.",
    tag: "Cloud",
    date: "Mar 04, 2026",
    read: "9 min",
  },
  {
    title: "Reverse-engineering a malicious npm package",
    excerpt: "Step-by-step deobfuscation of a real supply-chain attack we caught last month.",
    tag: "RE",
    date: "Feb 26, 2026",
    read: "15 min",
  },
  {
    title: "OSCP study plan that actually works",
    excerpt: "The 90-day routine our top students used to crush the exam.",
    tag: "Certification",
    date: "Feb 19, 2026",
    read: "8 min",
  },
  {
    title: "Why your WAF is lying to you",
    excerpt: "WAF bypass primitives that work against 80% of cloud-managed firewalls.",
    tag: "Web",
    date: "Feb 12, 2026",
    read: "11 min",
  },
];

const tags = ["All", "Pentest", "Threat Intel", "Cloud", "RE", "Web", "Certification"];

export default function Blog() {
  const featured = posts.find((p) => p.feat)!;
  const rest = posts.filter((p) => !p.feat);

  return (
    <div>
      <PageHero
        eyebrow="// blog"
        title={
          <>
            Field notes from the <span className="text-gradient">front lines</span>.
          </>
        }
        subtitle="Long-form write-ups, threat intel and lessons from real engagements — by hackers who do this for a living."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Tag chips */}
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {tags.map((t, i) => (
            <button
              key={t}
              className={`px-3 py-1.5 text-xs font-mono rounded-md border transition-all ${
                i === 0
                  ? "bg-[var(--color-neon)] text-black border-[var(--color-neon)]"
                  : "border-[rgba(34,255,136,0.2)] text-emerald-100/70 hover:border-[var(--color-neon)] hover:text-[var(--color-neon)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Featured */}
        <Card className="mb-8 lg:p-10 bg-gradient-to-br from-[rgba(34,255,136,0.08)] via-[rgba(2,8,5,0.6)] to-[rgba(2,8,5,0.6)]">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="aspect-video rounded-lg bg-gradient-to-br from-[rgba(34,255,136,0.2)] via-[rgba(34,255,136,0.05)] to-transparent border border-[rgba(34,255,136,0.2)] flex items-center justify-center font-mono text-emerald-100/40 relative overflow-hidden">
              <div className="absolute inset-0 opacity-30" style={{
                backgroundImage: "linear-gradient(rgba(34,255,136,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,255,136,0.1) 1px, transparent 1px)",
                backgroundSize: "20px 20px"
              }} />
              <div className="relative font-mono text-sm text-[var(--color-neon)] glow-text">
                {`> exploit_chain.sh`}
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--color-neon)] mb-3">
                <span className="px-2 py-0.5 rounded bg-[rgba(34,255,136,0.15)] border border-[rgba(34,255,136,0.3)]">FEATURED</span>
                <Tag className="h-3 w-3" /> {featured.tag}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">{featured.title}</h2>
              <p className="mt-3 text-emerald-100/65">{featured.excerpt}</p>
              <div className="mt-5 flex items-center gap-4 text-xs text-emerald-100/50 font-mono">
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {featured.date}</span>
                <span>· {featured.read} read</span>
              </div>
              <Button className="mt-6">
                Read Full Write-up
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((p) => (
            <Card key={p.title} className="flex flex-col group cursor-pointer">
              <div className="h-32 -mx-6 -mt-6 mb-5 rounded-t-xl bg-gradient-to-br from-[rgba(34,255,136,0.15)] to-[rgba(34,255,136,0.02)] border-b border-[rgba(34,255,136,0.15)] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-40" style={{
                  backgroundImage: "linear-gradient(rgba(34,255,136,0.08) 1px, transparent 1px)",
                  backgroundSize: "10px 10px"
                }} />
                <Tag className="h-8 w-8 text-[var(--color-neon)] opacity-60 group-hover:opacity-100 group-hover:scale-110 transition" />
              </div>
              <div className="flex items-center gap-2 text-xs font-mono mb-3">
                <span className="px-2 py-0.5 rounded bg-[rgba(34,255,136,0.1)] text-[var(--color-neon)] border border-[rgba(34,255,136,0.2)]">{p.tag}</span>
                <span className="text-emerald-100/40">{p.date}</span>
              </div>
              <h3 className="text-lg font-semibold text-white group-hover:text-[var(--color-neon)] transition">{p.title}</h3>
              <p className="mt-2 text-sm text-emerald-100/60 flex-1">{p.excerpt}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-emerald-100/50 font-mono">
                <span>{p.read} read</span>
                <span className="text-[var(--color-neon)] flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
