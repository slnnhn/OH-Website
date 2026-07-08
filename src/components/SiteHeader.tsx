"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeMenu, toggleMenu } from "@/store/uiSlice";
import { NAV_LINKS, REQUEST_DEMO_HREF } from "@/lib/nav";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const menuOpen = useAppSelector((s) => s.ui.menuOpen);

  const headerRef = useRef<HTMLElement>(null);
  const overlayLinksRef = useRef<HTMLUListElement>(null);

  // Hide-on-scroll-down / reveal-on-scroll-up for the desktop bar.
  useEffect(() => {
    const header = headerRef.current;
    if (!header || prefersReducedMotion()) return;

    const quickY = gsap.quickTo(header, "yPercent", {
      duration: 0.5,
      ease: "expo.out",
    });

    let lastY = window.scrollY;
    let hidden = false;

    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastY;
      if (goingDown && y > 120 && !hidden) {
        hidden = true;
        quickY(-100);
      } else if (!goingDown && hidden) {
        hidden = false;
        quickY(0);
      }
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    dispatch(closeMenu());
  }, [pathname, dispatch]);

  // Escape to close + lock body scroll while the overlay is open.
  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(closeMenu());
    };
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen, dispatch]);

  // Staggered reveal of overlay links.
  useEffect(() => {
    const list = overlayLinksRef.current;
    if (!menuOpen || !list || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(list.children, {
        opacity: 0,
        y: 28,
        duration: 0.7,
        ease: "expo.out",
        stagger: 0.06,
      });
    }, list);

    return () => ctx.revert();
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-porcelain/80 backdrop-blur-md"
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <Link
          href="/"
          className="font-display text-2xl leading-none tracking-tight text-ink transition-opacity hover:opacity-70"
        >
          Ocula
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm transition-colors hover:text-ink ${
                    active ? "text-ink" : "text-ink-soft"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href={REQUEST_DEMO_HREF}
            className="hidden rounded-full bg-pine px-5 py-3 text-sm font-medium text-porcelain transition-colors hover:bg-ink lg:inline-block"
          >
            Request a demo
          </Link>

          <button
            type="button"
            onClick={() => dispatch(toggleMenu())}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="relative z-50 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-4 w-6">
              <span
                className={`absolute left-0 block h-0.5 w-6 bg-ink transition-transform duration-300 ${
                  menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 block h-0.5 w-6 bg-ink transition-transform duration-300 ${
                  menuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Full-screen mobile overlay */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-0 z-40 flex flex-col bg-porcelain lg:hidden"
      >
        <div className="flex flex-1 flex-col justify-center px-6 pt-16">
          <ul ref={overlayLinksRef} className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => dispatch(closeMenu())}
                    aria-current={active ? "page" : undefined}
                    className={`font-display text-4xl leading-tight tracking-tight transition-opacity hover:opacity-60 ${
                      active ? "text-pine" : "text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href={REQUEST_DEMO_HREF}
            onClick={() => dispatch(closeMenu())}
            className="mt-10 inline-block w-fit rounded-full bg-pine px-6 py-3 text-base font-medium text-porcelain transition-colors hover:bg-ink"
          >
            Request a demo
          </Link>
        </div>
      </div>
    </header>
  );
}
