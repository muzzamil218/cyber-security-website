import React from "react";
import { Link } from "react-router-dom";
import { Shield, Globe, Send, Code2, Rss } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="relative mt-24 border-t border-[rgba(34,255,136,0.15)] bg-[rgba(2,8,5,0.6)]">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[var(--color-neon)] to-transparent opacity-60" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[rgba(34,255,136,0.45)] bg-[rgba(34,255,136,0.06)]">
                <Shield className="h-4 w-4 text-[var(--color-neon)]" />
              </div>
              <div className="font-mono text-lg font-bold">
                <span className="text-white">null</span>
                <span className="text-[var(--color-neon)]">Byte</span>
              </div>
            </Link>
            <p className="mt-4 text-sm text-emerald-100/55 leading-relaxed">
              Modern ethical hacking education. Learn offensive & defensive
              security from industry pros — hands-on, in the browser.
            </p>
            <div className="mt-5 flex gap-2">
              {[Code2, Send, Rss, Globe].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-[rgba(34,255,136,0.2)] text-emerald-100/60 hover:text-[var(--color-neon)] hover:border-[var(--color-neon)] hover:shadow-[0_0_12px_rgba(34,255,136,0.4)] transition"
                  aria-label="social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          {[
            {
              title: "Learn",
              items: [
                ["Tutorials", "/tutorials"],
                ["Tools", "/tools"],
                ["Blog", "/blog"],
                ["Dashboard", "/dashboard"],
              ],
            },
            {
              title: "Company",
              items: [
                ["About", "/about"],
                ["Services", "/services"],
                ["Contact", "/contact"],
                ["Careers", "#"],
              ],
            },
            {
              title: "Legal",
              items: [
                ["Privacy Policy", "#"],
                ["Terms of Service", "#"],
                ["Responsible Disclosure", "#"],
                ["Code of Ethics", "#"],
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-xs uppercase tracking-[0.25em] text-[var(--color-neon)] mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.items.map(([label, to]) => (
                  <li key={label}>
                    <Link
                      to={to as string}
                      className="text-sm text-emerald-100/60 hover:text-[var(--color-neon)] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-[rgba(34,255,136,0.1)] flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-emerald-100/40 font-mono">
            © {new Date().getFullYear()} nullByte_ — Hack the planet, ethically.
          </p>
          <p className="text-xs text-emerald-100/40 font-mono">
            <span className="text-[var(--color-neon)]">$</span> uptime: 99.98%
            &nbsp;•&nbsp; latency: 12ms
          </p>
        </div>
      </div>
    </footer>
  );
};
