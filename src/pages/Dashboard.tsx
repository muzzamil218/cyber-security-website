import { Activity, Award, Flame, Trophy, Target, BookOpen, Bell, ChevronRight, TrendingUp } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

const recentLabs = [
  { name: "SQLi: Blind Boolean", cat: "Web", status: "Completed", score: 100, time: "yesterday" },
  { name: "Kerberoasting in AD", cat: "Network", status: "In Progress", score: 67, time: "2h ago" },
  { name: "Frida SSL Pinning Bypass", cat: "Mobile", status: "Completed", score: 95, time: "3 days ago" },
  { name: "AWS S3 Privesc", cat: "Cloud", status: "Pending", score: 0, time: "—" },
];

const skills = [
  { name: "Web Security", level: 82 },
  { name: "Network Pentesting", level: 67 },
  { name: "Cryptography", level: 54 },
  { name: "Reverse Engineering", level: 41 },
  { name: "Cloud Security", level: 38 },
];

const achievements = [
  { name: "First Blood", desc: "Solved a CTF challenge first" },
  { name: "Streak Master", desc: "30-day study streak" },
  { name: "Web Warrior", desc: "10 web labs completed" },
  { name: "Crypto Curious", desc: "Finished crypto fundamentals" },
];

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
        <div>
          <p className="text-sm font-mono text-[var(--color-neon)] mb-1">// dashboard</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Welcome back, <span className="text-gradient">operator_42</span>
          </h1>
          <p className="text-emerald-100/60 mt-1">You're on a 12-day streak. Keep the momentum.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4" /> Notifications
          </Button>
          <Button size="sm">
            <Target className="h-4 w-4" /> Resume Lab
          </Button>
        </div>
      </div>

      {/* Stat row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { Icon: Flame, label: "Current Streak", value: "12 days", sub: "+2 vs last week", color: "text-orange-400" },
          { Icon: Trophy, label: "Global Rank", value: "#1,284", sub: "↑ 87 positions", color: "text-yellow-400" },
          { Icon: Award, label: "XP Earned", value: "14,520", sub: "Level 28", color: "text-[var(--color-neon)]" },
          { Icon: Activity, label: "Labs Completed", value: "76 / 500", sub: "15.2% complete", color: "text-cyan-300" },
        ].map((s) => (
          <Card key={s.label}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-emerald-100/50">{s.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{s.value}</p>
                <p className="text-xs text-emerald-100/50 mt-1">{s.sub}</p>
              </div>
              <s.Icon className={`h-7 w-7 ${s.color}`} />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Activity / Recent labs */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-white text-lg">Recent Activity</h3>
              <p className="text-xs text-emerald-100/50 font-mono">// last 7 days</p>
            </div>
            <Button variant="ghost" size="sm">View all <ChevronRight className="h-4 w-4" /></Button>
          </div>

          {/* fake chart */}
          <div className="mb-6 h-32 flex items-end gap-2">
            {[40, 65, 30, 80, 55, 90, 72].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-sm bg-gradient-to-t from-[var(--color-neon-dim)] to-[var(--color-neon)] shadow-[0_0_10px_rgba(34,255,136,0.4)] hover:scale-y-105 origin-bottom transition-transform"
                  style={{ height: `${h}%` }}
                />
                <span className="text-[10px] font-mono text-emerald-100/40">
                  {["M","T","W","T","F","S","S"][i]}
                </span>
              </div>
            ))}
          </div>

          <div className="divide-y divide-[rgba(34,255,136,0.1)]">
            {recentLabs.map((l) => (
              <div key={l.name} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-md bg-[rgba(34,255,136,0.08)] border border-[rgba(34,255,136,0.2)] flex items-center justify-center">
                    <BookOpen className="h-4 w-4 text-[var(--color-neon)]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{l.name}</p>
                    <p className="text-xs text-emerald-100/40 font-mono">{l.cat} · {l.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-mono ${
                    l.status === "Completed" ? "text-[var(--color-neon)]" :
                    l.status === "In Progress" ? "text-yellow-300" : "text-emerald-100/40"
                  }`}>
                    {l.status}
                  </span>
                  <p className="text-xs text-emerald-100/40">{l.score}%</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Skills */}
        <Card>
          <div className="flex items-center gap-2 mb-5">
            <TrendingUp className="h-5 w-5 text-[var(--color-neon)]" />
            <h3 className="font-semibold text-white text-lg">Skill Matrix</h3>
          </div>
          <div className="space-y-4">
            {skills.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-emerald-100/80">{s.name}</span>
                  <span className="font-mono text-[var(--color-neon)]">{s.level}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-[rgba(34,255,136,0.08)] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[var(--color-neon-dim)] to-[var(--color-neon)] shadow-[0_0_8px_rgba(34,255,136,0.6)] transition-all"
                    style={{ width: `${s.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Achievements */}
        <Card className="lg:col-span-3">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-[var(--color-neon)]" />
              <h3 className="font-semibold text-white text-lg">Achievements</h3>
            </div>
            <span className="text-xs font-mono text-emerald-100/50">4 of 47 unlocked</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((a) => (
              <div
                key={a.name}
                className="flex items-center gap-3 p-3 rounded-lg border border-[rgba(34,255,136,0.15)] bg-[rgba(34,255,136,0.04)] hover:border-[var(--color-neon)] hover:shadow-[0_0_18px_rgba(34,255,136,0.18)] transition"
              >
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[var(--color-neon)] to-emerald-700 flex items-center justify-center shadow-[0_0_15px_rgba(34,255,136,0.4)]">
                  <Trophy className="h-5 w-5 text-black" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{a.name}</p>
                  <p className="text-xs text-emerald-100/50">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
