import { blogs } from "@/data/blog";
import { ChevronLeft, Clock, Tag } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FadeIn } from "@/components/helpers/FadeIn";

const BlogDetail = () => {
  const navigate = useNavigate();
  const { slug } = useParams();
  const blog = blogs.find(
    (b) => b.title.toLowerCase().replace(/\s+/g, "-") === slug,
  );

  if (!blog) {
    return (
      <div className="flex min-h-screen items-center justify-center text-xl text-muted-foreground">
        Blog not found
      </div>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-[820px] flex-col space-y-6 px-5 pb-16 pt-28">
      <FadeIn yOffset={10} duration={0.4}>
        <button
          onClick={() => navigate("/blogs")}
          className="nav-link -ml-3 flex w-fit cursor-pointer items-center gap-2"
        >
          <ChevronLeft size={16} strokeWidth={2.25} /> Back to Blogs
        </button>
      </FadeIn>

      <div className="flex flex-col gap-6">
        <FadeIn delay={0.1}>
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>
              {new Date(blog.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} />
              {blog.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-[28px] font-normal leading-tight tracking-tight sm:text-[32px]">
            {blog.title}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            {blog.description}
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="flex flex-wrap items-center gap-2">
            <Tag size={14} className="shrink-0 text-muted-foreground" />
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1 text-[11px] leading-none text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <hr className="border-white/10" />
        </FadeIn>

        <FadeIn delay={0.25}>
          <article
            className="
              prose prose-neutral dark:prose-invert max-w-none
              prose-headings:font-normal prose-headings:tracking-tight
              prose-h1:text-2xl prose-h1:sm:text-3xl
              prose-h2:text-xl prose-h2:sm:text-2xl
              prose-h3:text-lg prose-h3:sm:text-xl
              prose-h4:text-base prose-h4:sm:text-lg
              prose-h5:text-sm prose-h6:text-sm
              prose-p:text-muted-foreground
              prose-strong:font-medium prose-strong:text-foreground
              prose-a:font-normal prose-a:text-foreground prose-a:no-underline hover:prose-a:underline
              prose-hr:border-white/10 prose-th:border-white/10 prose-td:border-white/10
            "
          >
            <Markdown
              remarkPlugins={[remarkGfm]}
              components={{
                img: ({ src, alt }) => (
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    className="w-full rounded-[14px] border border-white/10"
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
