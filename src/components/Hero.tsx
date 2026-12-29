"use client";

import LightSculpture from "./LightSculpture";
import { Github, Linkedin, Mail, FileText, ArrowUpRight, Link as LinkIcon, Twitter, Facebook, Instagram, Youtube } from "lucide-react";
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
    const bioText = profile?.bio || "I am a B.Tech CSE student specializing in Machine Learning and Data Science.";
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
    return (
        <section id="hero">
            <div className="hero-inner">
                <div className="intro">
                    <p className="availability"><span />Available for opportunities</p>
                    <h1>{first} <span>{rest.join(" ")}.</span></h1>
                    <p className="role">AI Engineer <span>&amp;</span> Full-Stack Developer</p>
                    <p className="bio">{bioText}</p>
                    <div className="actions">
                        <a className="primary-action" href={hasProjects ? "#projects" : "https://github.com/deepak179-s?tab=repositories"}>
                            View projects <ArrowUpRight size={19} />
                        </a>
                        <a href={cvUrl} target="_blank" rel="noopener noreferrer">
                            <FileText size={17} /> Resume
                        </a>
                    </div>
                    <div className="socials">
                        {displaySocials.map(({ href, label, icon: Icon }) => (
                            <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                                <Icon size={21} strokeWidth={1.7} />
                            </a>
                        ))}
                    </div>
                </div>
                <div className="art" aria-hidden="true">
                    <LightSculpture />
                    <i /><i /><i /><i />
                </div>
            </div>
        </section>
    );
}
