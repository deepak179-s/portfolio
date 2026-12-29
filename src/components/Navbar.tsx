"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, useScroll } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ sections }: { sections: string[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const targets = [...sections, "contact"].map(id => document.getElementById(id));
    const update = () => {
      const current = targets.filter(el => el && el.getBoundingClientRect().top <= innerHeight * .35);
      setActive(current.at(-1)?.id ?? "hero");
    };
    const dismiss = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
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
    <nav className="site-nav" aria-label="Main">
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <div className="nav-inner">
        <a href="#hero" className="brand" aria-label="Deepak Kumar home" onClick={() => setOpen(false)}>DK<span>.</span></a>
        <div id="sections" className={open ? "links open" : "links"}>
          {sections.map(id => (
            <a key={id} href={'#' + id} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>
              {id === "hero" ? "Home" : id}
            </a>
          ))}
        </div>
        <div className="utilities">
          <ThemeToggle />
          <a href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={16} /></a>
          <button className="menu" aria-expanded={open} aria-controls="sections"
            aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
}
