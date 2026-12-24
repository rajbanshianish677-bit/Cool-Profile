export interface TechItem {
  name: string;
  icon?: string;
  darkIcon?: string;
}

export const skills: TechItem[] = [
  { name: "Python", icon: "/tech/python.svg" },
  { name: "Linux", icon: "/tech/linux.svg" },
  { name: "JavaScript", icon: "/tech/javascript.svg" },
  { name: "MySQL", icon: "/tech/mysql.svg" },
  { name: "Networking" },
  { name: "Cybersecurity" },
];

export const cybersecuritySkills: TechItem[] = [
  { name: "Nmap" },
  { name: "Metasploitable Lab" },
  { name: "tshark" },
  { name: "Ethical Hacking" },
];

export const networkingSkills: TechItem[] = [
  { name: "Wireshark" },
  { name: "Packet Tracer" },
  { name: "Routing & Switching" },
  { name: "TCP/IP" },
];

export const systemsSkills: TechItem[] = [
  { name: "Kali Linux" },
  { name: "Linux Mint" },
  { name: "Windows 11" },
  { name: "Windows Server 2019" },
  { name: "VMware" },
  { name: "Linux", icon: "/tech/linux.svg" },
];

export const programmingSkills: TechItem[] = [
  { name: "Python (OOP)", icon: "/tech/python.svg" },
  { name: "C++" },
  { name: "Scripting" },
  { name: "Data Structures" },
  { name: "HTML", icon: "/tech/html5.svg" },
  { name: "CSS", icon: "/tech/css3.svg" },
  { name: "JavaScript", icon: "/tech/javascript.svg" },
  { name: "PHP" },
];

export const dataSkills: TechItem[] = [
  { name: "MySQL", icon: "/tech/mysql.svg" },
  { name: "XAMPP" },
  { name: "JSON" },
  { name: "Git", icon: "/tech/git.svg" },
];

export const skillRows: {
  direction: "left" | "right";
  category: string;
  items: TechItem[];
}[] = [
  {
    direction: "left",
    category: "Cybersecurity",
    items: cybersecuritySkills,
  },
  {
    direction: "right",
    category: "Networking",
    items: networkingSkills,
  },
  {
    direction: "left",
    category: "Systems & VMs",
    items: systemsSkills,
  },
  {
    direction: "right",
    category: "Programming & Web",
    items: programmingSkills,
  },
  {
    direction: "left",
    category: "Data & Stack",
    items: dataSkills,
  },
];

export const projectTech = {
  python: { name: "Python", icon: "/tech/python.svg" },
  oop: { name: "OOP" },
  javascript: { name: "JavaScript", icon: "/tech/javascript.svg" },
  html: { name: "HTML", icon: "/tech/html5.svg" },
  css: { name: "CSS", icon: "/tech/css3.svg" },
  php: { name: "PHP" },
  cpp: { name: "C++" },
  mysql: { name: "MySQL", icon: "/tech/mysql.svg" },
  linux: { name: "Linux", icon: "/tech/linux.svg" },
  bash: { name: "Bash", icon: "/tech/bash.svg" },
  git: { name: "Git", icon: "/tech/git.svg" },
  wireshark: { name: "Wireshark" },
  tshark: { name: "tshark" },
  packetTracer: { name: "Packet Tracer" },
  networking: { name: "Networking" },
  ai: { name: "AI" },
  os: { name: "Operating Systems" },
  typescript: { name: "TypeScript", icon: "/tech/typescript.svg" },
  flask: { name: "Flask" },
  opencv: { name: "OpenCV" },
  ttkbootstrap: { name: "ttkbootstrap" },
  tkinter: { name: "tkinter" },
  prolog: { name: "Prolog" },
  assembly: { name: "Assembly" },
} as const;
