export interface SocialLink {
  name: string;
  handle?: string;
  icon: string;
  darkIcon?: string;
  href: string;
}

export const socials: SocialLink[] = [
  {
    name: "Github",
    handle: "rajbanshianish677-bit",
    icon: "/social/github.svg",
    darkIcon: "/social/github-dark.svg",
    href: "https://github.com/rajbanshianish677-bit",
  },
  {
    name: "Linkedin",
    handle: "in/anish-rajbanshi-0b28783b6",
    icon: "/social/linkedin.svg",
    darkIcon: "/social/linkedin-dark.svg",
    href: "https://www.linkedin.com/in/anish-rajbanshi-0b28783b6/",
  },
  {
    name: "Instagram",
    handle: "@anish_rajbanshi7",
    icon: "/social/instagram.svg",
    darkIcon: "/social/instagram-dark.svg",
    href: "https://www.instagram.com/anish_rajbanshi7/",
  },
  {
    name: "WhatsApp",
    handle: "@anish.rajbansi.07",
    icon: "/social/whatsapp.svg",
    href: "https://wa.me/anish.rajbansi.07",
  },
  {
    name: "Gmail",
    handle: "rajbanshianish677@gmail.com",
    icon: "/social/gmail.svg",
    href: "mailto:rajbanshianish677@gmail.com",
  },
];
