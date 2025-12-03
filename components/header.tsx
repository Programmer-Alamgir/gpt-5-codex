"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Home, Layers, Leaf, Phone, Shield } from "lucide-react";

const desktopNav = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/#industries", label: "Industries" },
  { href: "/contact", label: "Contact" },
];

const mobileTabs = [
  { href: "/", label: "Home", icon: Home },
  { href: "/services", label: "Services", icon: Layers },
  { href: "/projects", label: "Projects", icon: Shield },
  { href: "/about", label: "About", icon: Leaf },
  { href: "/contact", label: "Contact", icon: Phone },
];

export default function Header() {
  const pathname = usePathname();
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [currentHash, setCurrentHash] = useState("");

  useEffect(() => {
    const handler = () => {
      const scrolledFromBottom =
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 80;
      setIsAtBottom(scrolledFromBottom);
    };

    handler();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const updateHash = () => {
      setCurrentHash(window.location.hash);
    };
    const frame = requestAnimationFrame(updateHash);
    window.addEventListener("hashchange", updateHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", updateHash);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const frame = requestAnimationFrame(() => {
      setCurrentHash(window.location.hash);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  const resolveHash = () => {
    if (pathname !== "/") return "";
    if (currentHash) return currentHash;
    return "";
  };

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" && resolveHash() === "";
    }
    if (href.startsWith("/#")) {
      const targetHash = href.replace("/", "");
      return pathname === "/" && resolveHash() === targetHash;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/80 backdrop-blur lg:border-none lg:bg-transparent lg:backdrop-blur-none">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="brand-gradient grid h-11 w-11 place-items-center rounded-xl text-lg font-semibold uppercase tracking-tight text-white shadow-lg shadow-sky-500/30">
              Z
            </div>
            <div className="leading-tight">
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-sky-300">
                ZNZ
              </p>
              <p className="text-lg font-semibold text-white">Facilities</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-200 lg:flex">
            {desktopNav.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition hover:text-white ${active ? "text-white" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="tel:+97145879779"
              className="rounded-full border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 transition hover:border-sky-400 hover:text-white"
            >
              Call +971 4 587 9779
            </a>
            <a
              href="#contact"
              className="brand-gradient rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white transition shadow-lg shadow-sky-500/30"
            >
              Get Quote
            </a>
          </div>

        </div>
      </header>

      <nav
        className={`fixed inset-x-0 bottom-4 z-50 mx-auto flex w-[min(520px,92%)] items-center justify-between rounded-3xl border border-white/10 bg-slate-950/95 px-3 py-2 shadow-2xl shadow-black/40 backdrop-blur transition-transform duration-300 lg:hidden ${
          isAtBottom ? "translate-y-[110%] opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        {mobileTabs.map((item) => {
          const isActive = isLinkActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-1.5 text-[11px] font-medium transition ${
                isActive ? "bg-white/10 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}