export interface Blog {
  title: string;
  description: string;
  content: string;
  tags: string[];
  date: string;
  readTime: string;
  pinned?: boolean;
}

const blogFiles = import.meta.glob<string>("./blogs/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const blogs: Blog[] = Object.values(blogFiles)
  .map((file) => {
    const match = file.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!match)
      return {
        title: "Untitled",
        description: "",
        tags: [],
        date: "1970-01-01",
        readTime: "1 min read",
        content: file,
      };

    const frontmatterStr = match[1];
    const content = match[2];
    const data: Record<string, string | string[] | boolean> = {};

    frontmatterStr.split("\n").forEach((line) => {
      const splitIndex = line.indexOf(":");
      if (splitIndex === -1) return;
      const key = line.slice(0, splitIndex).trim();
      const raw = line.slice(splitIndex + 1).trim();

      if (raw.startsWith("[") && raw.endsWith("]")) {
        data[key] = raw
          .slice(1, -1)
          .split(",")
          .map((v) => v.trim().replace(/^"|"$/g, ""));
      } else if (raw === "true" || raw === "false") {
        data[key] = raw === "true";
      } else {
        data[key] = raw.replace(/^"|"$/g, "");
      }
    });

    const str = (
      value: string | string[] | boolean | undefined,
      fallback: string,
    ) => (typeof value === "string" ? value : fallback);

    return {
      title: str(data.title, "Untitled"),
      description: str(data.description, ""),
      tags: Array.isArray(data.tags) ? data.tags : [],
      date: str(data.date, "1970-01-01"),
      readTime: str(data.readTime, "1 min read"),
      pinned: data.pinned === true,
      content: content,
    };
  })
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
