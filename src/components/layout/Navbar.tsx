import React, { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Shield, Terminal } from "lucide-react";
import { cn } from "../../utils/cn";
import { Button } from "../ui/Button";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/tutorials", label: "Tutorials" },
  { to: "/tools", label: "Tools" },
  { to: "/blog", label: "Blog" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/contact", label: "Contact" },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-[rgba(2,6,10,0.85)] backdrop-blur-xl border-b border-[rgba(34,255,136,0.15)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="absolute inset-0 rounded-md bg-[var(--color-neon)] opacity-20 blur-md group-hover:opacity-40 transition-opacity" />
              <div className="relative flex h-9 w-9 items-center justify-center rounded-md border border-[rgba(34,255,136,0.45)] bg-[rgba(34,255,136,0.06)]">
                <Shield className="h-4 w-4 text-[var(--color-neon)]" strokeWidth={2.4} />
              </div>
            </div>
            <div className="font-mono text-lg font-bold tracking-tight">
              <span className="text-white">null</span>
              <span className="text-[var(--color-neon)] glow-text">Byte</span>
              <span className="text-white">_</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "relative px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-md group",
                      isActive
                        ? "text-[var(--color-neon)]"
                        : "text-emerald-100/70 hover:text-white"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {l.label}
                      <span
                        className={cn(
                          "pointer-events-none absolute left-3 right-3 -bottom-0.5 h-px bg-[var(--color-neon)] transition-all duration-300",
                          isActive
                            ? "opacity-100 shadow-[0_0_8px_rgba(34,255,136,0.7)]"
                            : "opacity-0 group-hover:opacity-60"
                        )}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Auth buttons */}
          <div className="hidden lg:flex items-center gap-2">
            <Button as="link" to="/login" variant="ghost" size="sm">
              Login
            </Button>
            <Button as="link" to="/signup" variant="primary" size="sm">
              <Terminal className="h-3.5 w-3.5" />
              Get Started
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden rounded-md p-2 text-[var(--color-neon)] border border-[rgba(34,255,136,0.25)] hover:border-[var(--color-neon)] transition"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile menu */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300",
            open ? "max-h-[500px] pb-4" : "max-h-0"
          )}
        >
          <ul className="flex flex-col gap-1 pt-2">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "block px-3 py-2 text-sm rounded-md border border-transparent",
                      isActive
                        ? "text-[var(--color-neon)] border-[rgba(34,255,136,0.3)] bg-[rgba(34,255,136,0.05)]"
                        : "text-emerald-100/70 hover:text-white hover:bg-[rgba(34,255,136,0.04)]"
                    )
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="flex gap-2 pt-3">
              <Button as="link" to="/login" variant="outline" size="sm" className="flex-1">
                Login
              </Button>
              <Button as="link" to="/signup" variant="primary" size="sm" className="flex-1">
                Sign Up
              </Button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};
