"use client";

import NightSky from "./NightSky";
import { useEffect, useState } from "react";
import { ArrowDown, Pause, Play, Globe2 } from "lucide-react";
import { Github, Linkedin, Mail, ArrowUpRight, Link as LinkIcon, Twitter, Facebook, Instagram, Youtube } from "lucide-react";
import type { Profile, SocialLink } from "@/types";

interface HeroProps {
    hasProjects: boolean;
    profile?: Profile | null;
    socialLinks?: SocialLink[];
}

// Map platform strings to icons
const getIcon = (platform: string) => {
    const p = platform.toLowerCase();
    if (p.includes("github")) return Github;
    if (p.includes("linkedin")) return Linkedin;
    if (p.includes("twitter") || p.includes("x")) return Twitter;
    if (p.includes("facebook")) return Facebook;
    if (p.includes("instagram")) return Instagram;
    if (p.includes("youtube")) return Youtube;
    if (p.includes("mail") || p.includes("email")) return Mail;
    return LinkIcon;
};

export default function Hero({ hasProjects, profile, socialLinks = [] }: HeroProps) {
    const name = profile?.name || "Deepak Kumar";
    const [paused, setPaused] = useState(false);
    const [time, setTime] = useState("");
    useEffect(() => {
        const clock = new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata",
        });
        const update = () => setTime(clock.format(new Date()));
        update();
        const timer = window.setInterval(update, 15000);
        return () => window.clearInterval(timer);
    }, []);
    const cvUrl = profile?.cv_url || "https://drive.google.com/file/d/1hjHBFBXq13E9bsxwfzi2lFCfSk4i-_eu/view?usp=sharing";

    // Fallback socials if empty
    const defaultSocials = [
        { icon: Github, href: "https://github.com/deepak179-s", label: "GitHub" },
        { icon: Linkedin, href: "https://www.linkedin.com/in/deepak179-s/", label: "LinkedIn" },
        { icon: Mail, href: "mailto:deepak17943@gmail.com", label: "Email" },
    ];

    const displaySocials = socialLinks && socialLinks.length > 0 
        ? socialLinks.map(link => ({
            icon: getIcon(link.platform),
            href: link.url,
            label: link.platform
        }))
        : defaultSocials;

    const [first, ...rest] = name.trim().split(/\s+/);
    const next = hasProjects ? "#projects" : "#about";
    return (
        <section id="hero" className={paused ? "paused" : ""}>
            <NightSky paused={paused} />
            <div className="wrap hero-frame">
                <div className="intro">
                    <p className="available"><span /> Available for opportunities</p>
                    <h1><span>{first}</span> <em>{rest.join(" ")}.</em></h1>
                    <p className="role">AI Engineer <span aria-hidden="true">✦</span> Full-Stack Developer</p>
                    <div className="actions">
                        <a className="pill solid" href={next}>
                            {hasProjects ? "View my work" : "About me"} <ArrowDown size={17} />
                        </a>
                        <a className="pill" href={cvUrl} target="_blank" rel="noopener noreferrer">
                            Résumé <ArrowUpRight size={18} />
                        </a>
                    </div>
                </div>
                <div className="hero-foot">
                    <div className="socials">
                        {displaySocials.map(({ href, label, icon: Icon }) => (
                            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                                <Icon size={20} strokeWidth={1.7} />
                            </a>
                        ))}
                    </div>
                    <a className="scroll-cue mono" href={next}><span /> Scroll to explore</a>
                    <div className="local-time mono">
                        <Globe2 size={16} /> India <time>{time} IST</time>
                        <button type="button" onClick={() => setPaused(!paused)}
                            aria-label={paused ? "Play sky animation" : "Pause sky animation"}>
                            {paused ? <Play size={14} /> : <Pause size={14} />}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
