import { Code2, Bug, Smartphone, Terminal, Database, Cloud, Zap, ShieldCheck, Brain, Video, FileSpreadsheet, Award } from 'lucide-react';
import { Project, Skill, Experience, Stat, Certification } from './types';

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/ankit-patel-230b5619a",
  email: "ankitpatel.ljmca@gmail.com",
  phone: "+91 9898101167"
};

export const HERO_ROLES = [
  "Senior QA Engineer",
  "Web, Mobile & API Testing Expert",
  "Manual + AI-Driven QA",
  "Mentor & Bug Hunter"
];

export const STATS: Stat[] = [
  { label: "Years Experience", value: "7+", icon: Code2 },
  { label: "Manual Test Cases", value: "500+", icon: FileSpreadsheet },
  { label: "Team Efficiency", value: "+30%", icon: Zap },
  { label: "Bug Hunter Level", value: "Elite", icon: ShieldCheck },
];

export const SKILLS: Skill[] = [
  { name: "Selenium WebDriver", level: 95, category: "Automation" },
  { name: "Postman API", level: 90, category: "Tools" },
  { name: "JMeter", level: 85, category: "Tools" },
  { name: "Python", level: 80, category: "Languages" },
  { name: "MySQL / Database", level: 85, category: "Languages" },
  { name: "Mobile Testing (iOS/Android)", level: 95, category: "Manual" },
  { name: "Jira / TestRail", level: 90, category: "Tools" },
  { name: "AI-Driven QA", level: 80, category: "Automation" },
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Senior QA Engineer",
    company: "Pandit Ventures Pvt. Ltd.",
    period: "May 2022 - Present",
    description: "Spearheaded end-to-end testing initiatives, executing 500+ manual & regression test cases. Integrated Postman & JMeter to cut defect turnaround by 20% and ensured zero P1 issues for 3 consecutive releases."
  },
  {
    role: "QA Engineer",
    company: "Radixweb",
    period: "Jan 2022 - May 2022",
    description: "Collaborated closely with product & dev teams to deliver high-quality releases. Focused on rigorous API validation, database testing, and reducing production defects."
  },
  {
    role: "QA Engineer",
    company: "Intelivita",
    period: "Mar 2020 - May 2021",
    description: "Specialized in delivering flawless iOS & Android mobile applications. Conducted extensive functional and exploratory testing to ensure seamless user experiences."
  },
  {
    role: "QA Engineer",
    company: "Lodestone Software Services",
    period: "Apr 2018 - Nov 2019",
    description: "Executed comprehensive test strategies using Agile methodologies. Focused on manual testing precision and detailed bug tracking and reporting."
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "AI-Powered Test Case Generator",
    category: "Google Sheets + Hugging Face",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1000",
    tech: ["Google Apps Script", "AI API", "Automation"]
  },
  {
    id: 2,
    title: "Instagram Crash Bug Report",
    category: "Mobile App Testing",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1000",
    tech: ["Manual Testing", "Crash Analysis", "iOS"]
  },
  {
    id: 3,
    title: "Reels Audio Button Bug",
    category: "Functional Testing",
    image: "https://images.unsplash.com/photo-1611262588024-d12430b98920?auto=format&fit=crop&q=80&w=1000",
    tech: ["Bug Reproduction", "UI/UX", "Android"]
  },
  {
    id: 4,
    title: "Story Flip Format Issue",
    category: "Video Processing Bug",
    image: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&q=80&w=1000",
    tech: ["Exploratory Testing", "Media", "Logs"]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Generative AI Overview for Project Managers",
    issuer: "PMI",
    date: "2024",
    image: "https://images.credly.com/size/340x340/images/2ec30096-189f-4315-9c60-a29d4793540e/image.png",
    link: "https://www.credly.com/badges/adffd073-b88d-4ab0-b85e-88cdbcf09d2d/linked_in_profile"
  },
  {
    title: "Introduction to Selenium",
    issuer: "Simplilearn",
    date: "April 2025",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Selenium_Logo.png", 
    link: "https://simpli-web.app.link/e/X29kMK4VwSb"
  },
  {
    title: "MongoDB Logging Basics",
    issuer: "MongoDB",
    date: "April 2025",
    image: "https://webimages.mongodb.com/_com_assets/cms/kuyjf3vea2hg34daa-horizontal_White.svg",
    link: "https://learn.mongodb.com/c/B1rwQRmDQdCTvPBsQbmrYA"
  },
  {
    title: "MongoDB Data Management", 
    issuer: "MongoDB",
    date: "April 2025",
    image: "https://webimages.mongodb.com/_com_assets/cms/kuyjf3vea2hg34daa-horizontal_White.svg",
    link: "https://learn.mongodb.com/c/a1gVGesgQlKA94CVE3yJAQ"
  }
];