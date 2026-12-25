export interface TechItem {
  name: string;
  icon?: string;
  darkIcon?: string;
}

export const skills: TechItem[] = [
  { name: "Python", icon: "/tech/python.svg" },
  { name: "Linux", icon: "/tech/linux.svg" },
  { name: "PHP", icon: "/tech/php.svg" },
  { name: "MySQL", icon: "/tech/mysql.svg" },
  { name: "Networking", icon: "/tech/routing-switching.svg" },
  { name: "Cybersecurity", icon: "/tech/ethical-hacking.svg" },
];

const cybersecuritySkills: TechItem[] = [
  { name: "Nmap", icon: "/tech/nmap.svg" },
  { name: "Metasploitable Lab", icon: "/tech/metasploitable.svg" },
  { name: "tshark", icon: "/tech/tshark.svg" },
  { name: "Ethical Hacking", icon: "/tech/ethical-hacking.svg" },
];

const networkingSkills: TechItem[] = [
  { name: "Wireshark", icon: "/tech/wireshark.svg" },
  { name: "Packet Tracer", icon: "/tech/cisco.svg" },
  { name: "Routing & Switching", icon: "/tech/routing-switching.svg" },
  { name: "TCP/IP", icon: "/tech/tcp-ip.svg" },
];

const systemsSkills: TechItem[] = [
  { name: "Kali Linux", icon: "/tech/kalilinux.svg" },
  { name: "Linux Mint", icon: "/tech/linuxmint.svg" },
  { name: "Windows 11", icon: "/tech/windows.svg" },
  { name: "Windows Server 2019", icon: "/tech/windows-server.svg" },
  { name: "VMware", icon: "/tech/vmware.svg" },
  { name: "Linux", icon: "/tech/linux.svg" },
];

const programmingSkills: TechItem[] = [
  { name: "Python (OOP)", icon: "/tech/python.svg" },
  { name: "C++", icon: "/tech/cplusplus.svg" },
  { name: "Scripting", icon: "/tech/scripting.svg" },
  { name: "Data Structures", icon: "/tech/data-structures.svg" },
  { name: "HTML", icon: "/tech/html5.svg" },
  { name: "CSS", icon: "/tech/css3.svg" },
  { name: "JavaScript", icon: "/tech/javascript.svg" },
  { name: "PHP", icon: "/tech/php.svg" },
];

const dataSkills: TechItem[] = [
  { name: "MySQL", icon: "/tech/mysql.svg" },
  { name: "XAMPP", icon: "/tech/xampp.svg" },
  { name: "JSON", icon: "/tech/json.svg" },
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
  php: { name: "PHP", icon: "/tech/php.svg" },
  cpp: { name: "C++", icon: "/tech/cplusplus.svg" },
  mysql: { name: "MySQL", icon: "/tech/mysql.svg" },
  linux: { name: "Linux", icon: "/tech/linux.svg" },
  bash: { name: "Bash", icon: "/tech/bash.svg" },
  git: { name: "Git", icon: "/tech/git.svg" },
  wireshark: { name: "Wireshark", icon: "/tech/wireshark.svg" },
  tshark: { name: "tshark", icon: "/tech/tshark.svg" },
  packetTracer: { name: "Packet Tracer", icon: "/tech/cisco.svg" },
  networking: { name: "Networking", icon: "/tech/routing-switching.svg" },
  ai: { name: "AI" },
  os: { name: "Operating Systems" },
  typescript: { name: "TypeScript", icon: "/tech/typescript.svg" },
  flask: { name: "Flask", icon: "/tech/flask.svg" },
  opencv: { name: "OpenCV", icon: "/tech/opencv.svg" },
  ttkbootstrap: { name: "ttkbootstrap" },
  tkinter: { name: "tkinter" },
  prolog: { name: "Prolog" },
  assembly: { name: "Assembly" },
} as const;
