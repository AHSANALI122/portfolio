export const profile = {
  name: "Ahsan Ali",
  title: "Agentic AI Engineer & Full-Stack Developer",
  tagline:
    "I build AI agents, chatbots & SaaS apps with Python, FastAPI, Next.js & LangChain.",
  location: "Faisalabad, Punjab, Pakistan",
  email: "ahsanali4029@gmail.com",
  github: "https://github.com/AHSANALI122",
  linkedin: "https://www.linkedin.com/in/ahsanali-6871913a3",
  about: [
    "I'm an Agentic AI Engineer and Full-Stack Developer who builds AI-powered web applications that save businesses time and money — from autonomous AI agents to full SaaS platforms.",
    "Over the past 2+ years freelancing, I've shipped real products: a content-repurposing SaaS, an e-commerce support agent with RAG, a lead-generation agent, and an AI job-hunting assistant. I work end-to-end — backend, frontend, AI integration, and deployment.",
  ],
};

export type Project = {
  title: string;
  blurb: string;
  stack: string[];
  href: string;
};

export const projects: Project[] = [
  {
    title: "Echo — Content Repurposing SaaS",
    blurb:
      "Turns long-form content & URLs into platform-specific posts for X, LinkedIn, Instagram and newsletters. Features an autonomous tool-calling agent, JWT auth and per-user history.",
    stack: ["Next.js 14", "FastAPI", "PostgreSQL", "Gemini", "Tailwind"],
    href: "https://github.com/AHSANALI122/content-repurposing-app",
  },
  {
    title: "E-Commerce Customer Support Agent",
    blurb:
      "AI support agent that answers order, refund & policy questions using a RAG pipeline with confidence scoring, live order lookups, auto ticket escalation and real-time streaming chat.",
    stack: ["LangChain", "Groq / Llama 3.3 70B", "Chroma", "FastAPI"],
    href: "https://github.com/AHSANALI122/customer-support-agent",
  },
  {
    title: "AI Employee — Job Hunter",
    blurb:
      "Parses a user's CV, finds matching jobs, generates personalized cover letters and sends alerts — built on a containerized microservices architecture with workflow automation.",
    stack: ["Next.js", "FastAPI", "Gemini", "Docker", "n8n", "WebSockets"],
    href: "https://github.com/AHSANALI122/Ai-employee-job-hunter",
  },
  {
    title: "Lead Generation Agent",
    blurb:
      "An autonomous agent that automates identifying and qualifying potential business leads, streamlining the top of the sales funnel.",
    stack: ["Python", "Agentic Workflow", "LLM"],
    href: "https://github.com/AHSANALI122/lead-generation-",
  },
];

export const skillGroups: { label: string; items: string[] }[] = [
  {
    label: "AI / Agents",
    items: [
      "Agentic AI",
      "LangChain",
      "RAG",
      "LLMs",
      "OpenAI API",
      "Prompt Engineering",
      "Vector DBs (Chroma)",
      "n8n",
    ],
  },
  {
    label: "Backend",
    items: [
      "Python",
      "FastAPI",
      "REST APIs",
      "SQLModel",
      "PostgreSQL",
      "JWT Auth",
    ],
  },
  {
    label: "Frontend",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
    ],
  },
  {
    label: "Tools",
    items: ["Docker", "Git / GitHub", "Vercel", "Web Scraping"],
  },
];
