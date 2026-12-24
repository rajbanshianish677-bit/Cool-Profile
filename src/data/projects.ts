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
const org = (repo: string) => `https://github.com/Byte-Quill/${repo}`;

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
    name: "Smart CCTV — Face Recognition Security System",
    imgSrc: "/projects/smart-cctv.svg",
    description:
      "Real-time facial recognition surveillance: identify family members, detect intruders, and trigger alerts — using nothing more than a webcam.",
    about:
      "A Byte-Quill project: real-time facial recognition surveillance with a webcam. Runs on PC, Raspberry Pi 5, and ESP32-CAM, built with Python 3.12+ and OpenCV, covered by 40 passing tests.",
    features: [
      "Real-time face recognition from a webcam.",
      "Identify family members and detect intruders.",
      "Runs on PC, Raspberry Pi 5, and ESP32-CAM.",
      "Python 3.12+ with OpenCV, 40 tests passing.",
    ],
    techStack: [projectTech.python, projectTech.opencv, projectTech.ai],
    liveLink: org("smart_cctv"),
    githubLink: org("smart_cctv"),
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
    name: "Digital Library Management System",
    imgSrc: "/projects/library-management.svg",
    description:
      "Library management system in PHP & MySQL/MariaDB — lightweight, server-rendered, for physical books.",
    about:
      "A Byte-Quill project: lightweight, server-rendered library software for physical books, designed for PHP 8.x with MySQL/MariaDB. Public catalog with search and availability filters, book detail pages with borrow/reserve actions, and login/register accounts.",
    features: [
      "Public catalog with search, availability filter, and book cards.",
      "Book detail pages with metadata and borrow/reserve actions.",
      "Login and register account pages.",
      "PHP 8.x + MySQL/MariaDB, shared-hosting friendly.",
    ],
    techStack: [
      projectTech.php,
      projectTech.mysql,
      projectTech.html,
      projectTech.css,
      projectTech.javascript,
    ],
    liveLink: org("library-management-system"),
    githubLink: org("library-management-system"),
  },
  {
    name: "File Manager",
    imgSrc: "/projects/file-manager.svg",
    description:
      "A modern, cross-platform file management system with a GUI, built with Python 3, Tkinter, and ttkbootstrap.",
    about:
      "A Byte-Quill project: a modern cross-platform GUI file manager built with Python 3, Tkinter, and ttkbootstrap — sortable icon-rich list views, places sidebar, breadcrumbs, type-ahead, and live recursive search.",
    features: [
      "Browse in a sortable, icon-rich list view.",
      "Places sidebar with recent folders and mounted volumes.",
      "Breadcrumb navigation, type-ahead, and live recursive search.",
    ],
    techStack: [
      projectTech.python,
      projectTech.tkinter,
      projectTech.ttkbootstrap,
    ],
    liveLink: org("file-manager"),
    githubLink: org("file-manager"),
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
];
