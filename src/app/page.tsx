import type { SocialLink } from "@/types";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SkillsHighlight from "@/components/SkillsHighlight";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { createClient } from "@/utils/supabase/server";
import dynamic from "next/dynamic";

// Dynamically import heavy interactive components
const LeetCode = dynamic(() => import("@/components/LeetCode"));
const GitHub = dynamic(() => import("@/components/GitHub"));

export const revalidate = 0; // Disable caching so admin edits appear instantly

export default async function Home() {
  const supabase = await createClient();
  
  // Fetch data with error handling (graceful fallback if keys are missing)
  let profile = null;
  let projects = [];
  let experience = [];
  let education = [];
  let certifications = [];
  let skills = [];
  let socialLinks: SocialLink[] = [];

  try {
    console.log("Fetching data from Supabase...");
    const [profileRes, projectsRes, experienceRes, educationRes, certsRes, skillsRes, linksRes] = await Promise.all([
      supabase.from("profile").select("*").single(),
      supabase.from("projects").select("*").order("order_index", { ascending: true }),
      supabase.from("experience").select("*").order("order_index", { ascending: true }),
      supabase.from("education").select("*").order("order_index", { ascending: true }),
      supabase.from("certifications").select("*").order("order_index", { ascending: true }),
      supabase.from("skills").select("*").order("order_index", { ascending: true }),
      supabase.from("social_links").select("*").order("order_index", { ascending: true }),
    ]);
    console.log("Data fetched!");

    profile = profileRes.data;
    projects = projectsRes.data || [];
    experience = experienceRes.data || [];
    education = educationRes.data || [];
    certifications = certsRes.data || [];
    skills = skillsRes.data || [];
    socialLinks = linksRes.data || [];
  } catch (e) {
    console.error("Supabase connection error. Fallback to static UI if needed.", e);
  }

  // Extract config
  let showLeetCode = true;
  let showGitHub = true;
  let displaySocialLinks: SocialLink[] = [];

  if (socialLinks && socialLinks.length > 0) {
    displaySocialLinks = socialLinks.filter((link) => !link.platform.startsWith('config:'));
    const lcConf = socialLinks.find((link) => link.platform === 'config:show_leetcode');
    const ghConf = socialLinks.find((link) => link.platform === 'config:show_github');
    
    if (lcConf) showLeetCode = lcConf.url === 'true';
    if (ghConf) showGitHub = ghConf.url === 'true';
  }

  return (
    <>
      <Navbar sections={[
        "hero",
        ...(!skills.length ? ["skills"] : []),
        ...(projects.length ? ["projects"] : []),
        ...(skills.length ? ["skills"] : []),
        ...(experience.length ? ["experience"] : []),
        ...(education.length ? ["education"] : []),
        ...(certifications.length ? ["certifications"] : []),
        "about",
      ]} />
      <main>
        <Hero hasProjects={projects.length > 0} profile={profile} socialLinks={displaySocialLinks} />
        <SkillsHighlight standalone={!skills.length} />
        <Projects projects={projects} />
        <Skills skills={skills} />
        {showLeetCode && <LeetCode />}
        {showGitHub && <GitHub />}
        <Experience experience={experience} />
        <Education education={education} />
        <Certifications certifications={certifications} />
        <About profile={profile} />
        <Contact socialLinks={displaySocialLinks} email={profile?.email} />
      </main>
      <Footer socialLinks={displaySocialLinks} profile={profile} />
    </>
  );
}
