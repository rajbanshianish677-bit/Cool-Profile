import { blogs } from "@/data/blog";
import { ChevronLeft, Clock, Tag } from "lucide-react";
import { Link, useParams } from "react-router";
import Markdown from "react-markdown";
import { slugify } from "@/lib/slug";
import remarkGfm from "remark-gfm";
import { FadeIn } from "@/components/helpers/FadeIn";
import { useEffect } from "react";
import StatusPage from "./StatusPage";

const BlogDetail = () => {
  const { slug } = useParams();
  const blog = blogs.find((b) => slugify(b.title) === slug);

  useEffect(() => {
    document.title = blog
      ? `${blog.title} | Anish Rajbanshi`
      : "404 Not Found | Anish Rajbanshi";
  }, [blog]);

  if (!blog) {
    return <StatusPage status={404} />;
  }

  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-[820px] flex-col space-y-6 px-5 pb-16 pt-28"
    >
      <FadeIn yOffset={10} duration={0.4}>
        <Link
          to="/blogs"
          className="nav-link -ml-3 flex min-h-11 w-fit items-center gap-2 sm:min-h-0"
        >
          <ChevronLeft size={16} strokeWidth={2.25} aria-hidden="true" /> Back
          to Blogs
        </Link>
      </FadeIn>

      <div className="flex flex-col gap-6">
        <FadeIn delay={0.1}>
          <div className="flex items-center justify-between text-xs tabular-nums text-muted-foreground">
            <span>
              {new Date(blog.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} aria-hidden="true" />
              {blog.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-[clamp(1.75rem,3.5vw,2rem)] font-normal leading-tight tracking-tight text-balance">
            {blog.title}
          </h1>
          <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-pretty text-muted-foreground">
            {blog.description}
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="flex flex-wrap items-center gap-2">
            <Tag
              size={14}
              className="shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-foreground/10 bg-foreground/[0.04] px-2 py-1 text-[11px] leading-none text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <hr className="border-foreground/10" />
        </FadeIn>

        <FadeIn delay={0.25}>
          <article
            className="
              prose prose-neutral dark:prose-invert max-w-[65ch] overflow-x-auto
              prose-headings:font-normal prose-headings:tracking-tight
              prose-h1:text-2xl prose-h1:sm:text-3xl
              prose-h2:text-xl prose-h2:sm:text-2xl
              prose-h3:text-lg prose-h3:sm:text-xl
              prose-h4:text-base prose-h4:sm:text-lg
              prose-h5:text-sm prose-h6:text-sm
              prose-p:text-muted-foreground
              prose-strong:font-medium prose-strong:text-foreground
              prose-a:font-normal prose-a:text-foreground prose-a:no-underline hover:prose-a:underline
              prose-hr:border-foreground/10 prose-th:border-foreground/10 prose-td:border-foreground/10
              [&_table]:block [&_table]:overflow-x-auto [&_pre]:overflow-x-auto
            "
          >
            <Markdown
              remarkPlugins={[remarkGfm]}
              components={{
                img: ({ src, alt }) => (
                  <img
                    src={src}
                    alt={alt ?? ""}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-[14px] border border-foreground/10"
                  />
                ),
              }}
            >
              {blog.content}
            </Markdown>
          </article>
        </FadeIn>
      </div>
    </main>
  );
};

export default BlogDetail;
