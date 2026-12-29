"use client";

import { useState, useRef } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import SectionTitle from "./SectionTitle";
import type { SocialLink } from "@/types";
import { getPlatformDetails } from "@/utils/helpers";
import toast from "react-hot-toast";

interface ContactProps {
    socialLinks?: SocialLink[];
    email?: string;
}

export default function Contact({ socialLinks = [], email }: ContactProps) {
    const formRef = useRef<HTMLFormElement>(null);
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const address = email || socialLinks.find(link => /mail/i.test(link.platform))?.url.replace(/^mailto:/, "") || "deepak17943@gmail.com";
    const socials = socialLinks.filter(link => !/mail/i.test(link.platform));
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(address);
            toast.success("Email address copied");
        } catch {
            toast.error("Select the email address to copy it manually.");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formRef.current) return;

        setIsSubmitting(true);
        setError("");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "bfb7bc7c-13a0-45e7-b159-49bb47a926de",
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                }),
            });
            const result = await response.json();

            if (result.success) {
                setSubmitted(true);
                setFormData({ name: "", email: "", message: "" });
                toast.success("Message sent successfully! I'll get back to you soon.", {
                    icon: '🚀',
                });
                setTimeout(() => setSubmitted(false), 5000);
            } else {
                const errorMsg = result.message || "Failed to send message. Please try again later.";
                setError(errorMsg);
                toast.error(errorMsg);
            }
        } catch (err) {
            console.error("Failed to send email:", err);
            setError("Failed to send message. Please try again or email me directly.");
            toast.error("Network error. Please try again later.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="contact">
            <div className="wrap split">
                <div>
                    <SectionTitle title="Let’s" accent="talk" label="Contact"/>
                    <div className="contact-email">
                        <a href={"mailto:" + address}>{address}</a>
                        <button type="button" aria-label="Copy email address" onClick={copy}><Copy size={18}/></button>
                    </div>
                    <div className="contact-links">
                        {socials.map(({platform, url}) => {
                            const {name, href} = getPlatformDetails(platform, url);
                            return <a key={name} className="link" href={href} target="_blank" rel="noreferrer">
                                {name} <ArrowUpRight size={16}/></a>;
                        })}
                    </div>
                </div>
                <form ref={formRef} onSubmit={handleSubmit}>
                    <label>Your name
                        <input name="name" autoComplete="name" required placeholder="Name" disabled={isSubmitting}
                            value={formData.name} onChange={e => setFormData({...formData, name:e.target.value})}/>
                    </label>
                    <label>Email address
                        <input name="email" autoComplete="email" type="email" required placeholder="you@example.com"
                            value={formData.email} disabled={isSubmitting}
                            onChange={e => setFormData({...formData, email:e.target.value})}/>
                    </label>
                    <label>Message
                        <textarea name="message" required rows={4} placeholder="What would you like to work on?"
                            value={formData.message} disabled={isSubmitting}
                            onChange={e => setFormData({...formData, message:e.target.value})}/>
                    </label>
                    {error && <p role="alert">{error}</p>}
                    <button className="pill solid" type="submit" disabled={isSubmitting || submitted}>
                        {isSubmitting ? "Sending…" : submitted ? "Message sent" : "Send message"} <ArrowUpRight size={18}/>
                    </button>
                </form>
            </div>
        </section>
    );
}
