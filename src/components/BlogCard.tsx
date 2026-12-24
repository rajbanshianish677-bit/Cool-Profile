import type { Blog } from "@/data/blog";
import { ArrowUpRight, Clock, Pin } from "lucide-react";
import { useNavigate } from "react-router";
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
  const navigate = useNavigate();
  const slug = `/blogs/${slugify(title)}`;

  return (
    <div
      role="link"
      tabIndex={0}
      onClick={() => navigate(slug)}
      onPointerEnter={() => prefetchRoute(slug)}
      onFocus={() => prefetchRoute(slug)}
      onKeyDown={(e) => e.key === "Enter" && navigate(slug)}
      className="glass group flex w-full cursor-pointer flex-col gap-3 overflow-hidden p-5 transition-[translate,border-color,background] duration-250 hover:-translate-y-1 hover:border-(--glass-border-hover) hover:bg-(--glass-bg-strong)"
    >
      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
        <span>
          {new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={12} />
          {readTime}
        </span>
      </div>

      <div className="flex w-full flex-row items-start justify-between gap-4">
        <span className="line-clamp-2 flex items-center gap-2 text-[17px] font-medium tracking-tight text-foreground">
          {pinned && <Pin size={15} className="shrink-0 text-[#c6c6c6]" />}
          {title}
        </span>
        <ArrowUpRight className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground transition-colors duration-180 group-hover:text-foreground" />
      </div>

      <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground sm:line-clamp-3">
        {description}
      </p>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1 text-[11px] leading-none text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default BlogCard;
