import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Shield, KeyRound } from "lucide-react";
import { Button } from "../components/ui/Button";

export default function Login() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const inputCls =
    "w-full rounded-md bg-[rgba(2,8,5,0.6)] border border-[rgba(34,255,136,0.2)] pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-emerald-100/40 focus:outline-none focus:border-[var(--color-neon)] focus:shadow-[0_0_18px_rgba(34,255,136,0.25)] transition";

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <section className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--color-neon)] bg-[rgba(34,255,136,0.08)] shadow-[0_0_30px_rgba(34,255,136,0.3)] mb-4">
            <Shield className="h-6 w-6 text-[var(--color-neon)]" />
          </div>
          <h1 className="text-3xl font-bold text-white">Welcome back, hacker.</h1>
          <p className="text-sm text-emerald-100/55 mt-1 font-mono">$ authenticate --user</p>
        </div>

        <div className="rounded-xl border border-[rgba(34,255,136,0.2)] glass p-7 neon-border">
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-emerald-100/60 mb-1.5">EMAIL</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-emerald-100/40" />
                <input required type="email" placeholder="ada@nullbyte.academy" className={inputCls} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-mono text-emerald-100/60">PASSWORD</label>
                <Link to="#" className="text-xs text-[var(--color-neon)] hover:underline">Forgot?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-emerald-100/40" />
                <input required type={show ? "text" : "password"} placeholder="••••••••••" className={inputCls} />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-100/40 hover:text-[var(--color-neon)]"
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-emerald-100/65">
              <input type="checkbox" className="accent-[var(--color-neon)]" />
              Remember this device for 30 days
            </label>

            <Button type="submit" className="w-full">
              <KeyRound className="h-4 w-4" />
              Authenticate
            </Button>

            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[rgba(34,255,136,0.15)]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-[rgba(2,8,5,0.95)] px-2 text-emerald-100/40 font-mono">or</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button type="button" variant="outline" size="sm">GitHub</Button>
              <Button type="button" variant="outline" size="sm">Google</Button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-emerald-100/55">
            New to NullByte?{" "}
            <Link to="/signup" className="text-[var(--color-neon)] hover:underline">
              Create an account
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-emerald-100/40 font-mono">
          🔒 All sessions are 2FA-enforced and end-to-end logged.
        </p>
      </div>
    </section>
  );
}
