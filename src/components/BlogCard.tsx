import type { Blog } from "@/data/blog";
import { ArrowUpRight, Clock, Pin } from "lucide-react";
import { Link } from "react-router";
import { slugify } from "@/lib/slug";
import { prefetchRoute } from "@/lib/prefetch";

const BlogCard = ({
  title,
  description,
  tags,
  date,
  readTime,
  pinned,
}: Blog) => {
  const slug = `/blogs/${slugify(title)}`;

  return (
    <Link
      to={slug}
      onPointerEnter={() => prefetchRoute(slug)}
      onFocus={() => prefetchRoute(slug)}
      className="glass group flex w-full cursor-pointer flex-col gap-3 overflow-hidden p-5 transition-[translate,border-color,background] duration-250 hover:-translate-y-1 hover:border-(--glass-border-hover) hover:bg-(--glass-bg-strong)"
    >
      <div className="flex items-center justify-between text-xs tabular-nums text-muted-foreground">
        <span>
          {new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={12} aria-hidden="true" />
          {readTime}
        </span>
      </div>

      <div className="flex w-full flex-row items-start justify-between gap-4">
        <span className="line-clamp-2 flex items-center gap-2 text-[17px] font-medium tracking-tight text-foreground">
          {pinned && (
            <Pin
              size={15}
              className="shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          )}
          {title}
        </span>
        <ArrowUpRight
          className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground transition-colors duration-180 group-hover:text-foreground"
          aria-hidden="true"
        />
      </div>

      <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground sm:line-clamp-3">
        {description}
      </p>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-lg border border-foreground/10 bg-foreground/[0.04] px-2 py-1 text-[11px] leading-none text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
};

export default BlogCard;
