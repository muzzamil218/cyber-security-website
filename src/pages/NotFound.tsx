import { AlertTriangle, Terminal, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-[calc(100vh-10rem)] flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 rounded-full bg-red-500/20 blur-xl animate-pulse" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-xl border border-red-500/40 bg-red-500/5 text-red-400">
            <AlertTriangle className="h-8 w-8" />
          </div>
        </div>

        <h1 className="font-mono text-xl font-bold text-red-400 mb-2">
          [ERROR 404] AREA_NOT_FOUND
        </h1>
        
        <div className="rounded-lg border border-[rgba(34,255,136,0.15)] bg-[rgba(2,8,5,0.7)] p-5 font-mono text-left text-xs text-emerald-100/60 leading-relaxed mb-6">
          <div className="text-red-400/80">$ locate --resource current_url</div>
          <div className="text-red-400/60">[!] FATAL: Resource does not exist on this server.</div>
          <div className="mt-3 text-[var(--color-neon)]">$ trace --target router</div>
          <div>Tracing route...</div>
          <div>127.0.0.1 ➔ LOCALHOST</div>
          <div>??? ➔ <span className="text-red-400">LOST_IN_CYBERSPACE</span></div>
          <div className="mt-3 text-emerald-100/30">$ core_dump --reason</div>
          <div className="text-emerald-100/30">The requested endpoint was either taken down by federal order, or you typed a typo. Check your spelling and try again.</div>
        </div>

        <Button as="link" to="/" variant="outline">
          <ArrowLeft className="h-4 w-4" />
          <Terminal className="h-4 w-4" />
          Back to Terminal
        </Button>
      </div>
    </section>
  );
}
