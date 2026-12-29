"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Grid2X2, List, X } from "lucide-react";
import type { Project } from "@/types";
import SectionTitle from "./SectionTitle";

const number = (n: number) => String(n).padStart(2, "0");

function Preview({ project }: { project: Project }) {
  const src = project.image_url as string | { dark: string; light: string } | null;
  if (!src) return <span className="no-image">{project.title}</span>;
  const images = typeof src === "string" ? [src] : [src.dark, src.light];
  return (
    <span className="screen">
      {images.map((url, i) => (
        <Image key={i} src={url} alt="" fill sizes="(max-width: 760px) 92vw, 55vw"
          className={images.length === 1 ? "" : i ? "dark:hidden" : "hidden dark:block"} />
      ))}
    </span>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.demo_url && <a className="link" href={project.demo_url} target="_blank" rel="noreferrer">
        Live demo <ArrowUpRight size={16} /></a>}
      {project.github_url && <a className="link" href={project.github_url} target="_blank" rel="noreferrer">
        <Github size={16} /> Source code</a>}
    </div>
  );
}

function Details({ projects, initial, dismiss }: {
  projects: Project[]; initial: number; dismiss: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(initial);
  const project = projects[current];
  const [summary, ...points] = project.description.split("\n").filter(s => s.trim());
  function change(step: number) {
    setCurrent(i => (i + step + projects.length) % projects.length);
    dialog.current?.scrollTo(0, 0);
  }
  useEffect(() => {
    const el = dialog.current!;
    const opener = document.activeElement;
    el.showModal();
    return () => {
      el.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog ref={dialog} className="case-study" aria-labelledby="case-title"
      onCancel={dismiss} onClick={event => { if (event.target === event.currentTarget) dismiss(); }}
      onKeyDown={event => {
        if (event.key === "ArrowRight") change(1);
        if (event.key === "ArrowLeft") change(-1);
      }}>
      <div className="case-tools">
        <span className="mono" aria-live="polite">Project {number(current+1)} / {number(projects.length)}</span>
        {projects.length > 1 && <>
          <button aria-label="Previous project" onClick={() => change(-1)}><ArrowLeft size={18} /></button>
          <button aria-label="Next project" onClick={() => change(1)}><ArrowRight size={18} /></button>
        </>}
        <button aria-label="Close project" onClick={dismiss}><X size={20} /></button>
      </div>
      <article key={project.id} className="case-body">
        <h3 id="case-title">{project.title}</h3>
        <p>{summary}</p>
        <Links project={project} />
        <div className="case-image"><Preview project={project} /></div>
        {points.length > 0 && <ul>{points.map((line,i) => <li key={i}>{line}</li>)}</ul>}
        <div className="tags">{project.tech_stack?.map(tech => <span key={tech}>{tech}</span>)}</div>
      </article>
    </dialog>
  );
}

export default function Projects({ projects }: { projects: Project[] }) {
  const [list, setList] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const reduced = useReducedMotion();
  if (!projects.length) return null;
  return (
    <section className="block-section wrap" id="projects">
      <div className="section-row">
        <SectionTitle title="Selected" accent="work" label="Projects" />
        <div className="view-mode" role="group" aria-label="Project layout">
          <button aria-label="Grid view" aria-pressed={!list} onClick={() => setList(false)}><Grid2X2 size={18}/></button>
          <button aria-label="List view" aria-pressed={list} onClick={() => setList(true)}><List size={20}/></button>
        </div>
      </div>
      <div className={`works ${list ? "is-list" : "is-grid"}`}>
        {projects.map((project, i) => (
          <motion.article key={project.id} layout={reduced ? false : "position"}
            className="work" initial={false} transition={{type:"spring", stiffness:220, damping:28}}>
            <button className="open-project" onClick={() => setSelected(i)}
              aria-label={`View ${project.title} details`}
              onPointerMove={e => {
                if (reduced || list || e.pointerType !== "mouse") return;
                const box = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--rx", ((.5 - (e.clientY-box.top)/box.height)*8) + "deg");
                e.currentTarget.style.setProperty("--ry", (((e.clientX-box.left)/box.width-.5)*9) + "deg");
              }}>
              <span className="showcase"><Preview project={project}/></span>
              <span className="work-index mono">{number(i+1)}</span>
              <span className="work-title">{project.title}</span>
              <span className="round-link"><ArrowUpRight size={22}/></span>
            </button>
            <div className="work-copy">
              <p>{project.description.split("\n")[0]}</p>
              <div className="tags">
                {project.tech_stack?.slice(0,4).map(tech => <span key={tech}>{tech}</span>)}
                {project.tech_stack?.length > 4 && <button onClick={() => setSelected(i)}
                  aria-label={`All technologies for ${project.title}`}>+{project.tech_stack.length-4}</button>}
              </div>
              <Links project={project} />
            </div>
          </motion.article>
        ))}
      </div>
      {selected !== null && <Details projects={projects} initial={selected} dismiss={() => setSelected(null)} />}
    </section>
  );
}
