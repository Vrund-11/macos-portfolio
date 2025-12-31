import { ResumeData } from '@/types';

export const RESUME_DATA: ResumeData = {
  name: "Vrund Upadhyay",
  role: "Full-Stack Developer",
  location: "Ahmedabad, IND",
  contact: {
    email: "vrundupadhyay1103@gmail.com",
    phone: "+91 9978803941",
    github: "https://github.com/Vrund-11", 
    linkedin: "https://www.linkedin.com/in/vrund-upadhyay-190999249" 
  },
  certification: {
    title: "Full-Stack Development Certificate",
    school: "Sheryians Coding School",
    link: "https://drive.google.com/drive/folders/1eHxJtIlev-2JeJ8miluRvJ3apaNeALxx"
  },
  summary: "Full-Stack Developer focused on building AI-enabled web applications using React, Next.js, and Node.js. Hands-on experience integrating large language models, real-time communication systems, and authentication-backed backends. Actively developing production-oriented projects in conversational AI, voice agents, and workflow automation, with strong fundamentals in modern web architecture.",
  skills: {
    languages: ["JavaScript"],
    frontend: ["React.js", "Next.js", "Tailwind CSS", "ShadCN UI"],
    backend: ["Node.js", "Express.js", "REST APIs", "Socket.io"],
    databases: ["MongoDB (NoSQL)", "Supabase (SQL)"],
    ai_automation: ["OpenAI API", "Gemini API", "OpenRouter (Mistral)", "VAPI", "n8n"],
    tools: ["Git", "GitHub", "Postman", "API Dog"]
  },
  projects: [
    { 
      id: "talk2hire", 
      title: "TALK2HIRE", 
      date: "Aug 2025 – Present",
      github: "https://github.com/Vrund-11/Talk2Hire",
      description: "Voice-based AI interview platform enabling real-time, human-like conversations using VAPI voice agents.",
      stack: ["Next.js", "Supabase", "VAPI", "OpenRouter (Mistral)", "ShadCN UI", "n8n"],
      bullets: [
        "Built a voice-based AI interview platform enabling real-time, human-like conversations using VAPI voice agents.",
        "Integrated OpenRouter API with Mistral LLM to dynamically generate interview questions and responses.",
        "Implemented authentication and database workflows using Supabase for secure user management.",
        "Designing n8n-driven automation to generate AI-based candidate evaluations and HR recommendation reports."
      ]
    },
    { 
      id: "samvaad", 
      title: "SAMVAAD.AI", 
      date: "Aug 2025",
      github: "https://github.com/Vrund-11/Samvaad.Ai",
      description: "Real-time conversational AI platform using WebSockets for low-latency communication.",
      stack: ["React.js", "Node.js", "Express.js", "Socket.io", "Gemini API"],
      bullets: [
        "Developed a real-time conversational AI platform using WebSockets for low-latency communication.",
        "Implemented short-term conversational context using React useState to maintain message history during active user sessions.",
        "Integrated Gemini API for emotionally intelligent, context-aware responses."
      ]
    }
  ]
};
