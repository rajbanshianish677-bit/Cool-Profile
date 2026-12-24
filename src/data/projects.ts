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

const profile = "https://github.com/rajbanshianish677-bit";

export const projects: Project[] = [
  {
    name: "Tic-Tac-Toe AI",
    imgSrc: "/projects/tic-tac-toe-ai.svg",
    pinned: true,
    description: "Minimax opponent, difficulty tiers, accessible UI.",
    about:
      "A Tic-Tac-Toe game with a Minimax AI opponent. Difficulty tiers let you play casually or against the strongest line, and the board is built to be accessible.",
    features: [
      "Minimax AI opponent that evaluates the board and picks the strongest move.",
      "Difficulty tiers, from casual to unbeatable.",
      "Accessible UI with keyboard-friendly controls.",
    ],
    techStack: [
      projectTech.javascript,
      projectTech.html,
      projectTech.css,
      projectTech.ai,
    ],
    liveLink: "https://github.com/rajbanshianish677-bit/tic-tac-game",
    githubLink: "https://github.com/rajbanshianish677-bit/tic-tac-game",
  },
  {
    name: "Traffic Analysis",
    imgSrc: "/projects/traffic-analysis.svg",
    description: "Live packet capture with tshark & DDoS patterns.",
    about:
      "Live packet capture and inspection with tshark and Wireshark, studying traffic patterns including DDoS signatures.",
    features: [
      "Live packet capture with tshark.",
      "Traffic inspection and pattern study in Wireshark.",
      "DDoS pattern recognition in captured traffic.",
    ],
    techStack: [projectTech.wireshark, projectTech.tshark, projectTech.linux],
    liveLink: profile,
    githubLink: profile,
  },
  {
    name: "Packet Tracer Lab",
    imgSrc: "/projects/packet-tracer-lab.svg",
    description: "Multi-router, switch & IP subnet topology.",
    about:
      "A multi-router, switch, and IP subnet topology built in Cisco Packet Tracer, covering routing and switching fundamentals.",
    features: [
      "Multi-router and switch topology.",
      "IP subnetting across the network.",
      "Routing and switching configuration in Packet Tracer.",
    ],
    techStack: [projectTech.packetTracer, projectTech.networking],
    liveLink: profile,
    githubLink: profile,
  },
  {
    name: "University CLI",
    imgSrc: "/projects/university-cli.svg",
    description: "Student records with OOP, JSON & validation.",
    about:
      "A Python CLI student record system built with OOP, JSON storage, and input validation.",
    features: [
      "Object-oriented design for student records.",
      "JSON-backed storage.",
      "Input validation on record entry.",
    ],
    techStack: [projectTech.python, projectTech.oop],
    liveLink: profile,
    githubLink: profile,
  },
  {
    name: "CPU Scheduling",
    imgSrc: "/projects/cpu-scheduling.svg",
    description: "Gantt charts comparing scheduling algorithms.",
    about:
      "Gantt chart visualization comparing CPU scheduling algorithms, built as an operating systems lab.",
    features: [
      "Gantt charts for each scheduling algorithm.",
      "Side-by-side algorithm comparison.",
    ],
    techStack: [projectTech.os, projectTech.cpp],
    liveLink: profile,
    githubLink: profile,
  },
  {
    name: "Linux Internals",
    imgSrc: "/projects/linux-internals.svg",
    description: "Kernel, memory & driver architecture study.",
    about:
      "Study notes on Linux architecture: kernel, memory management, processes, and device drivers.",
    features: [
      "Kernel architecture study.",
      "Memory and process fundamentals.",
      "Device driver architecture notes.",
    ],
    techStack: [projectTech.linux, projectTech.bash],
    liveLink: profile,
    githubLink: profile,
  },
];
