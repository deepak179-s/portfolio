"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { GitHubCalendar } from "react-github-calendar";
import { useTheme } from "next-themes";

const palette = {
  light: ["#ebe9f2", "#d6cbf9", "#aa97ea", "#8964dc", "#6139b9"],
  dark: ["#212232", "#4c3e73", "#8364bf", "#c6a8ff", "#ffc4a1"],
};

export default function GitHub() {
  const { resolvedTheme } = useTheme();
  const [stats, setStats] = useState<{repos:number; stars:number; contributions:number}>();

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/github", { signal: controller.signal })
      .then(res => res.ok ? res.json() : undefined)
      .then(setStats)
      .catch(() => { /* The calendar and profile link work independently. */ });
    return () => controller.abort();
  }, []);

  return (
    <section id="github" className="wrap activity">
      <div className="activity-head">
        <h2><Github/> GitHub</h2>
        {stats && <dl>
          <div><dt>Repositories</dt><dd>{stats.repos}</dd></div>
          <div><dt>Stars</dt><dd>{stats.stars}</dd></div>
          <div><dt>Contributions</dt><dd>{stats.contributions}</dd></div>
        </dl>}
        <a href="https://github.com/deepak179-s" className="link" target="_blank" rel="noreferrer">
          View profile <ArrowUpRight size={16}/></a>
      </div>
      <div className="calendar">
        {resolvedTheme && <GitHubCalendar username="deepak179-s" theme={palette}
          colorScheme={resolvedTheme === "light" ? "light" : "dark"}
          labels={{totalCount: (stats?.contributions ?? "{{count}}") + " contributions in the last year"}}
          blockSize={15} blockMargin={5} fontSize={12} />}
      </div>
    </section>
  );
}
