export interface App {
  slug: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  url: string;
  image?: string;
  featured?: boolean;
}

export interface CategoryInfo {
  slug: string;
  name: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export const categories: CategoryInfo[] = [
  {
    slug: "ai-assistants",
    name: "AI Assistants",
    description:
      "AI-powered assistants and chatbots built with Lovable. From customer support to personal productivity, these apps leverage the latest in AI technology.",
    seoTitle:
      "AI Assistants built with Lovable — Best Lovable Apps for AI in 2025",
    seoDescription:
      "Explore the best AI assistants and chatbots built with Lovable. Browse our directory of AI-powered apps for customer support, personal productivity, automation, and more. Find the top Lovable apps for AI.",
    keywords: [
      "best Lovable apps for AI",
      "Lovable apps directory AI",
      "AI assistants built with Lovable",
      "Lovable AI chatbots",
      "AI apps Lovable directory",
    ],
  },
  {
    slug: "productivity",
    name: "Productivity",
    description:
      "Boost your workflow with productivity apps built on Lovable. Task managers, note-taking tools, project dashboards, and more.",
    seoTitle:
      "Productivity Apps built with Lovable — Best Lovable Apps for Productivity in 2025",
    seoDescription:
      "Discover the best productivity apps built with Lovable. Browse task managers, note-taking apps, project management tools, and workflow automation. Find top Lovable apps for productivity.",
    keywords: [
      "best Lovable apps for productivity",
      "Lovable productivity tools",
      "productivity apps built with Lovable",
      "Lovable task manager",
      "Lovable project management apps",
    ],
  },
  {
    slug: "social",
    name: "Social",
    description:
      "Social networking and community apps built with Lovable. Connect, share, and collaborate with apps designed for modern communities.",
    seoTitle:
      "Social Apps built with Lovable — Best Lovable Social Apps Directory 2025",
    seoDescription:
      "Explore the best social networking and community apps built with Lovable. Browse social platforms, community hubs, messaging apps, and collaboration tools. Find top Lovable social apps.",
    keywords: [
      "best Lovable apps for social",
      "Lovable social networking apps",
      "social apps built with Lovable",
      "Lovable community apps",
      "Lovable social directory",
    ],
  },
];

export const apps: App[] = [
  {
    slug: "chatmind-ai",
    name: "ChatMind AI",
    description:
      "An intelligent AI chatbot assistant that helps with research, writing, coding, and brainstorming. Built with Lovable's intuitive builder.",
    category: "ai-assistants",
    tags: ["chatbot", "writing", "research"],
    url: "https://chatmind.lovable.app",
    featured: true,
  },
  {
    slug: "supportbot-pro",
    name: "SupportBot Pro",
    description:
      "AI-powered customer support chatbot that integrates with your knowledge base to provide instant, accurate answers to customers 24/7.",
    category: "ai-assistants",
    tags: ["customer-support", "chatbot", "automation"],
    url: "https://supportbot.lovable.app",
  },
  {
    slug: "docugenie",
    name: "DocuGenie",
    description:
      "AI document assistant that summarizes, translates, and extracts key insights from PDFs, Word docs, and web pages in seconds.",
    category: "ai-assistants",
    tags: ["documents", "summarization", "translation"],
    url: "https://docugenie.lovable.app",
    featured: true,
  },
  {
    slug: "codebuddy-ai",
    name: "CodeBuddy AI",
    description:
      "An AI pair programmer that helps developers write, debug, and refactor code across multiple languages. Built with Lovable.",
    category: "ai-assistants",
    tags: ["coding", "developer-tools", "debugging"],
    url: "https://codebuddy.lovable.app",
  },
  {
    slug: "voicemind",
    name: "VoiceMind",
    description:
      "Voice-controlled AI assistant that transcribes speech, answers questions, and executes commands — all hands-free.",
    category: "ai-assistants",
    tags: ["voice", "transcription", "accessibility"],
    url: "https://voicemind.lovable.app",
  },
  {
    slug: "taskflow",
    name: "TaskFlow",
    description:
      "A beautiful kanban-style task manager with AI-powered prioritization, deadline tracking, and team collaboration features.",
    category: "productivity",
    tags: ["task-management", "kanban", "collaboration"],
    url: "https://taskflow.lovable.app",
    featured: true,
  },
  {
    slug: "noteworthy",
    name: "NoteWorthy",
    description:
      "Smart note-taking app with markdown support, AI summarization, and seamless organization. Capture ideas effortlessly.",
    category: "productivity",
    tags: ["notes", "markdown", "knowledge-base"],
    url: "https://noteworthy.lovable.app",
    featured: true,
  },
  {
    slug: "sprintboard",
    name: "SprintBoard",
    description:
      "Agile project management dashboard with sprint planning, velocity tracking, and team retrospectives. Built on Lovable.",
    category: "productivity",
    tags: ["agile", "project-management", "sprints"],
    url: "https://sprintboard.lovable.app",
  },
  {
    slug: "focustime",
    name: "FocusTime",
    description:
      "Pomodoro timer and focus tracker with ambient sounds, session analytics, and distraction blocking. Maximize your deep work.",
    category: "productivity",
    tags: ["pomodoro", "focus", "time-tracking"],
    url: "https://focustime.lovable.app",
  },
  {
    slug: "habitloop",
    name: "HabitLoop",
    description:
      "Build better habits with streak tracking, visual progress charts, and AI-powered habit recommendations tailored to your goals.",
    category: "productivity",
    tags: ["habits", "goals", "self-improvement"],
    url: "https://habitloop.lovable.app",
  },
  {
    slug: "meetspace",
    name: "MeetSpace",
    description:
      "Virtual meeting space with spatial audio, screen sharing, and collaborative whiteboards. Social gatherings reimagined.",
    category: "social",
    tags: ["meetings", "video", "collaboration"],
    url: "https://meetspace.lovable.app",
    featured: true,
  },
  {
    slug: "tribehub",
    name: "TribeHub",
    description:
      "Community platform for creators to build membership sites, host discussions, and monetize their audience. Built with Lovable.",
    category: "social",
    tags: ["community", "creators", "membership"],
    url: "https://tribehub.lovable.app",
    featured: true,
  },
  {
    slug: "pixelchat",
    name: "PixelChat",
    description:
      "Real-time chat app with emoji reactions, threaded conversations, GIF support, and custom stickers for fun team communication.",
    category: "social",
    tags: ["chat", "messaging", "teams"],
    url: "https://pixelchat.lovable.app",
  },
  {
    slug: "eventloop",
    name: "EventLoop",
    description:
      "Social event planning app with RSVP tracking, shared calendars, polls, and group chat for organizing gatherings of any size.",
    category: "social",
    tags: ["events", "planning", "calendar"],
    url: "https://eventloop.lovable.app",
  },
  {
    slug: "feedcraft",
    name: "FeedCraft",
    description:
      "Curated social feed aggregator that pulls content from multiple platforms into one clean, algorithm-free timeline.",
    category: "social",
    tags: ["feed", "aggregator", "curation"],
    url: "https://feedcraft.lovable.app",
  },
];

export function getAppsByCategory(slug: string): App[] {
  return apps.filter((app) => app.category === slug);
}

export function getCategoryInfo(slug: string): CategoryInfo | undefined {
  return categories.find((cat) => cat.slug === slug);
}

export function getAllCategorySlugs(): string[] {
  return categories.map((cat) => cat.slug);
}

export function getFeaturedApps(): App[] {
  return apps.filter((app) => app.featured);
}