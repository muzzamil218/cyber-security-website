import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Shield, User, Terminal, CheckCircle2 } from "lucide-react";
import { Button } from "../components/ui/Button";

export default function Signup() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const inputCls =
    "w-full rounded-md bg-[rgba(2,8,5,0.6)] border border-[rgba(34,255,136,0.2)] pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-emerald-100/40 focus:outline-none focus:border-[var(--color-neon)] focus:shadow-[0_0_18px_rgba(34,255,136,0.25)] transition";

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <section className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl grid md:grid-cols-5 border border-[rgba(34,255,136,0.2)] rounded-xl overflow-hidden glass neon-border">
        {/* Left side: Perks */}
        <div className="md:col-span-2 bg-[rgba(34,255,136,0.03)] border-r border-[rgba(34,255,136,0.15)] p-6 flex flex-col justify-center">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--color-neon)] mb-6">
            <Terminal className="h-4 w-4" />
            <span>// join_network</span>
          </div>
          <h2 className="text-xl font-bold text-white mb-4">Initialize your training.</h2>
          <ul className="space-y-4">
            {[
              "500+ interactive hacking labs",
              "Pre-configured browser VMs",
              "Real-time global CTF board",
              "Industry-recognized certs",
            ].map((text) => (
              <li key={text} className="flex items-start gap-2 text-xs text-emerald-100/70">
                <CheckCircle2 className="h-4 w-4 text-[var(--color-neon)] shrink-0" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 pt-6 border-t border-[rgba(34,255,136,0.1)]">
            <div className="font-mono text-[10px] text-emerald-100/40 leading-relaxed">
              INITIALIZE SECURE_HANDSHAKE...<br />
              [OK] CIPHER_SUITE: AES-256-GCM<br />
              [OK] READY_FOR_ONBOARDING
            </div>
          </div>
        </div>

        {/* Right side: Form */}
        <div className="md:col-span-3 p-6 md:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white">Create Operator ID</h1>
            <p className="text-xs text-emerald-100/55 mt-1 font-mono">$ register --new-agent</p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-emerald-100/60 mb-1.5">CODENAME / USERNAME</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-emerald-100/40" />
                <input required type="text" placeholder="operator_42" className={inputCls} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-emerald-100/60 mb-1.5">EMAIL</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-emerald-100/40" />
                <input required type="email" placeholder="agent@nullbyte.academy" className={inputCls} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-emerald-100/60 mb-1.5">PASSWORD</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-emerald-100/40" />
                <input required type={show ? "text" : "password"} placeholder="Minimum 12 chars" className={inputCls} />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-100/40 hover:text-[var(--color-neon)]"
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <div className="mt-2 flex gap-1 h-1">
                {["bg-red-500", "bg-yellow-500", "bg-[var(--color-neon)]"].map((bg, i) => (
                  <div key={i} className={`flex-1 rounded-full ${bg} opacity-30`} />
                ))}
              </div>
              <span className="text-[10px] text-emerald-100/40 font-mono mt-1 block">Entropy score: 0 (No password entered)</span>
            </div>

            <label className="flex items-start gap-2 text-xs text-emerald-100/65">
              <input type="checkbox" required className="mt-0.5 accent-[var(--color-neon)]" />
              <span>
                I agree to the{" "}
                <Link to="#" className="text-[var(--color-neon)] hover:underline">
                  Ethical Code of Conduct
                </Link>{" "}
                and will not use these skills maliciously.
              </span>
            </label>

            <Button type="submit" className="w-full mt-2">
              <Shield className="h-4 w-4" />
              Initialize Account
            </Button>

            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[rgba(34,255,136,0.15)]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-[rgba(10,20,16,0.95)] px-2 text-emerald-100/40 font-mono">or register with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button type="button" variant="outline" size="sm">GitHub</Button>
              <Button type="button" variant="outline" size="sm">Google</Button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-emerald-100/55">
            Already have an ID?{" "}
            <Link to="/login" className="text-[var(--color-neon)] hover:underline">
              Authenticate here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
