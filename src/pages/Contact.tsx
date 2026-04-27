import { useState } from "react";
import { Mail, MapPin, Phone, Send, MessageSquare, ShieldCheck } from "lucide-react";
import { PageHero } from "../components/layout/PageHero";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inputCls =
    "w-full rounded-md bg-[rgba(2,8,5,0.6)] border border-[rgba(34,255,136,0.2)] px-4 py-2.5 text-sm text-white placeholder:text-emerald-100/40 focus:outline-none focus:border-[var(--color-neon)] focus:shadow-[0_0_18px_rgba(34,255,136,0.25)] transition";

  return (
    <div>
      <PageHero
        eyebrow="// contact"
        title={
          <>
            Open a <span className="text-gradient">secure channel</span>.
          </>
        }
        subtitle="Questions about training, partnerships or media? We typically reply within 24 hours."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Form */}
          <Card className="lg:col-span-2">
            <h3 className="text-xl font-bold text-white mb-1">Send us a message</h3>
            <p className="text-sm text-emerald-100/55 mb-6">All messages are encrypted in transit & at rest.</p>

            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-emerald-100/60 mb-1.5">NAME</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputCls}
                    placeholder="Ada Lovelace"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-emerald-100/60 mb-1.5">EMAIL</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputCls}
                    placeholder="ada@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-emerald-100/60 mb-1.5">SUBJECT</label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className={inputCls}
                  placeholder="Enterprise training inquiry"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-emerald-100/60 mb-1.5">MESSAGE</label>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={inputCls + " resize-none"}
                  placeholder="Tell us what you need..."
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs text-emerald-100/40 font-mono flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-neon)]" />
                  PGP key available on request
                </p>
                <Button type="submit">
                  {sent ? "Message Sent ✓" : "Send Message"}
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </Card>

          {/* Info */}
          <div className="space-y-5">
            <Card>
              <Mail className="h-6 w-6 text-[var(--color-neon)] mb-3" />
              <h4 className="font-semibold text-white">Email</h4>
              <p className="text-sm text-emerald-100/60 mt-1 font-mono">hello@nullbyte.academy</p>
              <p className="text-sm text-emerald-100/60 font-mono">security@nullbyte.academy</p>
            </Card>
            <Card>
              <Phone className="h-6 w-6 text-[var(--color-neon)] mb-3" />
              <h4 className="font-semibold text-white">Phone</h4>
              <p className="text-sm text-emerald-100/60 mt-1 font-mono">+1 (415) 555-0142</p>
              <p className="text-xs text-emerald-100/40 mt-1">Mon–Fri, 9am–6pm PT</p>
            </Card>
            <Card>
              <MapPin className="h-6 w-6 text-[var(--color-neon)] mb-3" />
              <h4 className="font-semibold text-white">HQ</h4>
              <p className="text-sm text-emerald-100/60 mt-1">340 Mission Street</p>
              <p className="text-sm text-emerald-100/60">San Francisco, CA</p>
            </Card>
            <Card className="bg-gradient-to-br from-[rgba(34,255,136,0.1)] to-transparent">
              <MessageSquare className="h-6 w-6 text-[var(--color-neon)] mb-3" />
              <h4 className="font-semibold text-white">Live Chat</h4>
              <p className="text-sm text-emerald-100/60 mt-1">Operators online now.</p>
              <Button variant="outline" size="sm" className="mt-3 w-full">Start Chat</Button>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
