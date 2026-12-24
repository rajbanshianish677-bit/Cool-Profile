import { projectTech } from "@/data/tech";
import type { TechItem } from "@/data/tech";

export interface Project {
  name: string;
  imgSrc: string;
  description: string;
  techStack: TechItem[];
  liveLink: string;
  githubLink: string;
  about: string;
  features: string[];
  pinned?: boolean;
  keyFeatures?: string[];
}

const gh = (repo: string) => `https://github.com/rajbanshianish677-bit/${repo}`;

export const projects: Project[] = [
  {
    name: "Tic-Tac-Toe AI",
    imgSrc: "/projects/tic-tac-toe-ai.svg",
    pinned: true,
    description:
      "A responsive Tic-Tac-Toe game built with HTML, CSS, and JavaScript.",
    about:
      "A responsive Tic-Tac-Toe game with a Minimax AI opponent, difficulty tiers, and an accessible UI.",
    features: [
      "Minimax opponent, difficulty tiers, accessible UI.",
      "Responsive board for mobile and desktop.",
      "Built with HTML, CSS, and JavaScript.",
    ],
    techStack: [
      projectTech.html,
      projectTech.css,
      projectTech.javascript,
      projectTech.ai,
    ],
    liveLink: "https://rajbanshianish677-bit.github.io/tic-tac-game/",
    githubLink: gh("tic-tac-game"),
  },
  {
    name: "Flowers",
    imgSrc: "/projects/flowers.svg",
    description:
      "A premium interactive generative flower gallery hand-coded from SVG paths, gradients, and filters.",
    about:
      "An interactive generative flower gallery built entirely from SVG paths, gradients, and filters — no images, no frameworks, no external requests.",
    features: [
      "Generative flowers drawn with SVG geometry.",
      "No images, frameworks, or external requests.",
      "Live at GitHub Pages.",
    ],
    techStack: [projectTech.html, projectTech.css, projectTech.javascript],
    liveLink: "https://rajbanshianish677-bit.github.io/flowers/",
    githubLink: gh("flowers"),
  },
  {
    name: "MY-Portfolio",
    imgSrc: "/projects/my-portfolio.svg",
    description:
      "Personal portfolio website with an editorial layout, built with vanilla HTML, CSS, and JavaScript.",
    about:
      "The original Anish Rajbanshi portfolio: a single-page site with about, education, projects, skills, journey, FAQ, and contact sections. No frameworks or build step.",
    features: [
      "Vanilla HTML, CSS, and JavaScript — no build step.",
      "Responsive layout with mobile menu and reduced-motion support.",
      "Contact form wired to Formspree.",
    ],
    techStack: [projectTech.html, projectTech.css, projectTech.javascript],
    liveLink: "https://portfolio.anishrajbanshi.com.np",
    githubLink: gh("MY-Portfolio"),
  },
  {
    name: "Book — Library Management System",
    imgSrc: "/projects/book.svg",
    description:
      "Full-featured library management system in Python and Flask with CLI and web interfaces.",
    about:
      "A library management system with two interfaces: an interactive terminal CLI and a responsive web dashboard with real-time statistics.",
    features: [
      "CLI and web interfaces in one system.",
      "Web dashboard with real-time statistics.",
      "Built with Python and Flask.",
    ],
    techStack: [
      projectTech.python,
      projectTech.flask,
      projectTech.html,
      projectTech.css,
      projectTech.javascript,
    ],
    liveLink: gh("book"),
    githubLink: gh("book"),
  },
  {
    name: "PyFile Manager",
    imgSrc: "/projects/py.svg",
    description:
      "Cross-platform file manager in Python with tkinter — no external dependencies.",
    about:
      "A simple GUI file manager built with Python's standard library: tkinter for the interface and shutil/os for file operations.",
    features: [
      "Browse files and folders in a two-pane layout.",
      "Back / forward / up / home navigation.",
      "No external dependencies — standard library only.",
    ],
    techStack: [projectTech.python, projectTech.tkinter],
    liveLink: gh("py"),
    githubLink: gh("py"),
  },
  {
    name: "Caesar Cipher",
    imgSrc: "/projects/caser-cipher.svg",
    description:
      "Encrypt, decrypt, and crack messages with the Caesar cipher in terminal, browser, or API.",
    about:
      "A Caesar cipher tool that encrypts, decrypts, and cracks messages — from the terminal, in the browser, or via API.",
    features: [
      "Encrypt and decrypt messages.",
      "Crack cipher text automatically.",
      "Terminal, browser, and API usage.",
    ],
    techStack: [projectTech.python, projectTech.html, projectTech.javascript],
    liveLink: gh("caser-cipher"),
    githubLink: gh("caser-cipher"),
  },
  {
    name: "Vercel Plugin",
    imgSrc: "/projects/vercel-plugin.svg",
    description:
      "Comprehensive Vercel ecosystem plugin with a relational knowledge graph, skills, and specialized agents.",
    about:
      "A plugin that turns any AI agent into a Vercel expert: relational knowledge graph, skills for every major product, specialized agents, and Vercel conventions. Supported on Claude Code, Cursor, and GitHub Copilot CLI.",
    features: [
      "Relational knowledge graph of the Vercel ecosystem.",
      "Skills and agents for major Vercel products.",
      "Works across Claude Code, Cursor, and Copilot CLI.",
    ],
    techStack: [projectTech.typescript, projectTech.javascript],
    liveLink: "https://vercel.com/docs/agent-resources/vercel-plugin",
    githubLink: gh("vercel-plugin"),
  },
  {
    name: "Password Vault + Strength Checker",
    imgSrc: "/projects/password-strength.svg",
    description:
      "Check your password strength, with a vault for multiple passwords.",
    about:
      "A website to manage multiple passwords, with a Python password strength checker. Entries show a live-computed strength badge, sorted weakest-first.",
    features: [
      "Vault: add, view, and delete password entries.",
      "Live strength badge per entry, sorted weakest-first.",
      "Python strength checker tool.",
    ],
    techStack: [
      projectTech.python,
      projectTech.html,
      projectTech.css,
      projectTech.javascript,
    ],
    liveLink: "https://password-strength-swart.vercel.app/checker",
    githubLink: gh("password-strength"),
  },
  {
    name: "OOP Study Project",
    imgSrc: "/projects/opp.svg",
    description: "C++ OOP study project.",
    about:
      "A study project for object-oriented programming, spanning C++, Python, and Prolog.",
    features: [
      "OOP concepts practiced across C++ and Python.",
      "Study project repo: opp.",
    ],
    techStack: [projectTech.cpp, projectTech.python, projectTech.prolog],
    liveLink: gh("opp"),
    githubLink: gh("opp"),
  },
  {
    name: "Bank System — Advanced OOP Banking",
    imgSrc: "/projects/bank-sys.svg",
    description:
      "Terminal-based banking simulator demonstrating clean OOP principles in Python.",
    about:
      "A terminal-based banking simulator showcasing encapsulation, static and class methods, constructors, and conditional validation rules in Python.",
    features: [
      "Secure financial transactions in a terminal simulator.",
      "OOP scoping, access modifiers, and constructors.",
      "Conditional validation rules.",
    ],
    techStack: [projectTech.python, projectTech.oop],
    liveLink: gh("bank-sys"),
    githubLink: gh("bank-sys"),
  },
  {
    name: "Instagram Profile Picture Downloader",
    imgSrc: "/projects/insta-pp.svg",
    description:
      "Lightweight Python script using instaloader to download any Instagram profile picture in full resolution.",
    about:
      "A Python script built on instaloader that downloads an Instagram user's profile picture in full resolution, using a local browser cookie session.",
    features: [
      "Full-resolution profile picture download.",
      "Minimal clutter: no geotags, comments, or metadata saved.",
      "Uses a local browser cookie session.",
    ],
    techStack: [projectTech.python],
    liveLink: gh("insta_pp"),
    githubLink: gh("insta_pp"),
  },
  {
    name: "Prolog Exercises",
    imgSrc: "/projects/pro-log.svg",
    description:
      "Prolog logic exercises: family relationships and student subject queries.",
    about:
      "Prolog exercises covering family relationships (father, mother, grandparent) and student comparisons — who studies AI, who shares a subject.",
    features: [
      "Family relationship facts and queries.",
      "Student subject comparison queries.",
    ],
    techStack: [projectTech.prolog],
    liveLink: gh("pro-log"),
    githubLink: gh("pro-log"),
  },
  {
    name: "Programming Practicals",
    imgSrc: "/projects/pop-practical.svg",
    description: "Basic knowledge of programming — Python and HTML practicals.",
    about:
      "Programming practical exercises covering basic Python and HTML fundamentals.",
    features: ["Basic programming practicals.", "Python and HTML exercises."],
    techStack: [projectTech.python, projectTech.html],
    liveLink: gh("pop-practical2-3"),
    githubLink: gh("pop-practical2-3"),
  },
  {
    name: "Emu Language Practice",
    imgSrc: "/projects/emu-language.svg",
    description: "Assembly language practice repo.",
    about: "Assembly language practice exercises.",
    features: ["Assembly language practice."],
    techStack: [projectTech.assembly],
    liveLink: gh("emu-language"),
    githubLink: gh("emu-language"),
  },
  {
    name: "Dataing App Thumbnail",
    imgSrc: "/projects/dataing-app.svg",
    description:
      "Data web UI/UX where we can learn web development and understand how it works.",
    about:
      "A data web UI/UX learning project, planned to become fully functional in the future.",
    features: [
      "Web UI/UX learning frontend.",
      "Educational walkthrough of how web apps work.",
    ],
    techStack: [projectTech.html, projectTech.python],
    liveLink: gh("dataing-app-thumnail"),
    githubLink: gh("dataing-app-thumnail"),
  },
  {
    name: "Tracking App",
    imgSrc: "/projects/tracking-app.svg",
    description:
      "Frontend built to become fully operational — made for educational purposes for web development learners.",
    about:
      "A frontend tracking app built for learning web development, planned to become fully functional.",
    features: [
      "Educational frontend for web learners.",
      "Built with HTML, CSS, and JavaScript.",
    ],
    techStack: [projectTech.html, projectTech.css, projectTech.javascript],
    liveLink: gh("Tracking-app"),
    githubLink: gh("Tracking-app"),
  },
  {
    name: "Valentine",
    imgSrc: "/projects/valentine.svg",
    description:
      "Valentine-themed web app built with JavaScript, CSS, and HTML.",
    about: "A Valentine-themed interactive web app, live on Vercel.",
    features: ["Interactive Valentine web experience.", "Live demo on Vercel."],
    techStack: [projectTech.javascript, projectTech.css, projectTech.html],
    liveLink: "https://valentine-iota-woad.vercel.app",
    githubLink: gh("valentine"),
  },
];
