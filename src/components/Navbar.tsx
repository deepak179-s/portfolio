"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, useScroll } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ sections }: { sections: {id: string; label: string}[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const targets = [...sections, {id: "contact"}].map(({id}) => document.getElementById(id));
    const update = () => {
      const visible = targets.filter(el => el && el.getBoundingClientRect().top <= innerHeight * .34);
      setActive(visible.at(-1)?.id ?? "hero");
      setScrolled(scrollY > 38);
    };
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", dismiss);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", dismiss);
    };
  }, [sections]);

  return (
    <header className={`mast ${scrolled ? "compact" : ""} ${open ? "expanded" : ""}`}>
      <nav className="wrap" aria-label="Main">
        <a className="mark" href="#hero" onClick={() => setOpen(false)} aria-label="Deepak Kumar home">
          <svg width="48" height="32" viewBox="5 12 56 40" aria-hidden="true">
            <path d="M7 16h10a16 16 0 1 1 0 32H7zm7 7v18h3a9 9 0 0 0 0-18zM34 16h7v13l10-13h8L47 31l12 17h-9l-9-14v14h-7z" fill="currentColor" fillRule="evenodd"/>
          </svg>
        </a>
        <div className="nav-links" id="navigation">
          {sections.map(({id, label}) => (
            <a key={id} href={'#' + id} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>
              {label}
              {active === id && <motion.span className="underline" layoutId="nav-line" />}
            </a>
          ))}
        </div>
        <div className="utilities">
          <ThemeToggle />
          <a href="#contact" className="action" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={16}/></a>
          <button type="button" className="menu" aria-label="Toggle navigation" aria-expanded={open}
            aria-controls="navigation" onClick={() => setOpen(!open)}>
            {open ? <X/> : <Menu/>}
          </button>
        </div>
      </nav>
      <motion.div className="progress" style={{scaleX:scrollYProgress}} />
      {open && <button className="curtain" aria-label="Close menu" onClick={() => setOpen(false)} />}
    </header>
  );
}
