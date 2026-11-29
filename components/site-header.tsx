"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icon";
import { Logo } from "@/components/logo";
import { navLinks, site } from "@/lib/content";

function applyScheme(value: "light" | "dark" | null) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) meta.content = value ?? "light dark";
  if (value === "light" || value === "dark") {
    document.documentElement.dataset.theme = value;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

function readStoredScheme(): "light" | "dark" | null {
  try {
    const value = localStorage.getItem("color-scheme");
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#beranda");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    applyScheme(readStoredScheme());
    const onStorage = (event: StorageEvent) => {
      if (event.key !== "color-scheme") return;
      const next = event.newValue === "light" || event.newValue === "dark" ? event.newValue : null;
      applyScheme(next);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function toggleTheme() {
    const stored = readStoredScheme();
    const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const current = stored ?? system;
    const target = current === "dark" ? "light" : "dark";
    try {
      if (target === system) {
        localStorage.removeItem("color-scheme");
        applyScheme(null);
      } else {
        localStorage.setItem("color-scheme", target);
        applyScheme(target);
      }
    } catch {
      applyScheme(target);
    }
  }

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const mq = window.matchMedia("(min-width: 861px)");
    const onMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    mq.addEventListener("change", onMediaChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      mq.removeEventListener("change", onMediaChange);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="site-header">
      <a href="#main-content" className="skip-link visually-hidden">
        Lewati ke konten utama
      </a>
      <div className="wrap header-inner">
        <Logo />
        <nav className="nav-right" aria-label="Utama">
          <ul className={open ? "links open" : "links"} id="site-nav">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  onClick={() => {
                    setActive(link.href);
                    setOpen(false);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <button type="button" className="theme-toggle" onClick={toggleTheme}>
              <span className="theme-opt-dark">
                <Icon name="moon" size={18} />
                <span className="visually-hidden">Aktifkan mode gelap</span>
              </span>
              <span className="theme-opt-light">
                <Icon name="sun" size={18} />
                <span className="visually-hidden">Aktifkan mode terang</span>
              </span>
            </button>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="site-nav"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <Icon name={open ? "x" : "menu"} size={20} />
            </button>
            <a
              href={site.gdoPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <span>Baca GDO</span>
              <Icon name="arrow-right" size={15} />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
