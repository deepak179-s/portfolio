"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, useScroll } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import BackgroundMusic from "./BackgroundMusic";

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
          <svg width="56" height="41" viewBox="0 0 62 46" aria-hidden="true">
            <path fill="none" stroke="currentColor" strokeWidth="4.5" d="M4 9h7a14 14 0 0 1 0 28H4zM31 7v32m16-31L32 23l17 15"/>
            <path fill="#ffbd98" d="m54 1 1.8 5.2L61 8l-5.2 1.8L54 15l-1.8-5.2L47 8l5.2-1.8z"/>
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
          <BackgroundMusic />
          <ThemeToggle />
          <a href="#contact" className="pill" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={16}/></a>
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
