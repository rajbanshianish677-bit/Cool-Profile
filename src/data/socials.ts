export interface SocialLink {
  name: string;
  icon: string;
  darkIcon?: string;
  href: string;
}

export const socials: SocialLink[] = [
  {
    name: "Github",
    icon: "/social/github.svg",
    darkIcon: "/social/github-dark.svg",
    href: "https://github.com/rajbanshianish677-bit",
  },
  {
    name: "Linkedin",
    icon: "/social/linkedin.svg",
    darkIcon: "/social/linkedin-dark.svg",
    href: "https://www.linkedin.com/in/anish-rajbanshi-0b28783b6/",
  },
  {
    name: "Instagram",
    icon: "/social/instagram.svg",
    darkIcon: "/social/instagram-dark.svg",
    href: "https://www.instagram.com/anish_rajbanshi7/",
  },
  {
    name: "WhatsApp",
    icon: "/social/whatsapp.svg",
    href: "https://wa.me/anish.rajbansi.07",
  },
  {
    name: "Gmail",
    icon: "/social/gmail.svg",
    href: "mailto:rajbanshianish677@gmail.com",
  },
];
