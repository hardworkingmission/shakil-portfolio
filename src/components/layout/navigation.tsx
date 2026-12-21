"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { DownloadResume } from "@/components/shared/ui";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export function Navigation() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const { resolvedTheme, setTheme } = useTheme();
  const drawer = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const notify = () => setHash(window.location.hash);
    const frame = requestAnimationFrame(notify);
    window.addEventListener("hashchange", notify);
    const desktop = matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) drawer.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", notify);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [pathname]);

  const links = (mobile = false) =>
    navItems.map(({ label, href }) => {
      const isAnchor = href.startsWith("/#");
      const active = isAnchor
        ? pathname === "/" && href.slice(1) === hash
        : href === "/"
          ? pathname === "/" && !hash
          : pathname === href || pathname.startsWith(href + "/");
      return (
        <Link
          key={href}
          className="nav-link"
          href={href}
          aria-current={active ? (isAnchor ? "location" : "page") : undefined}
          onClick={() => {
            setHash(isAnchor ? href.slice(1) : "");
            if (mobile) drawer.current?.close();
          }}
        >
          {label}
        </Link>
      );
    });

  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <Link
          href="/"
          className="monogram"
          aria-label="SS. Shakil Shaikh home"
          onClick={() => setHash("")}
        >
          SS<span>.</span>
        </Link>
        <nav aria-label="Primary" className="desktop-nav">
          {links()}
        </nav>
        <div className="actions flex-nowrap gap-1 md:gap-2">
          <Button
            className="order-2 md:order-0"
            variant="icon"
            type="button"
            aria-label="Toggle light and dark theme"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <Sun className="theme-sun" size={19} aria-hidden />
            <Moon className="theme-moon" size={19} aria-hidden />
          </Button>
          <DownloadResume compact />
          <div className="mobile-toggle order-3">
            <Button
              ref={toggle}
              variant="icon"
              type="button"
              aria-label="Open navigation"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => {
                drawer.current?.showModal();
                setOpen(true);
              }}
            >
              <Menu size={20} aria-hidden />
            </Button>
          </div>
        </div>
      </div>
      <dialog
        ref={drawer}
        id="mobile-navigation"
        aria-label="Site navigation"
        className="drawer"
        onClose={() => {
          setOpen(false);
          toggle.current?.focus();
        }}
        onClick={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.target === event.currentTarget &&
            (event.clientY < bounds.top || event.clientY > bounds.bottom)
          )
            event.currentTarget.close();
        }}
      >
        <nav className="container-shell" aria-label="Mobile">
          <Button
            className="drawer-close"
            variant="icon"
            aria-label="Close navigation"
            onClick={() => drawer.current?.close()}
          >
            <X size={20} />
          </Button>
          {links(true)}
          <Link
            href="/#services"
            className="nav-link"
            onClick={() => {
              setHash("#services");
              drawer.current?.close();
            }}
          >
            Services
          </Link>
          <Link
            href="/resume"
            className="nav-link"
            onClick={() => drawer.current?.close()}
          >
            Online Résumé
          </Link>
        </nav>
      </dialog>
    </header>
  );
}
