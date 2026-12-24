import BlogCard from "@/components/BlogCard";
import { blogs } from "@/data/blog";
import { ChevronLeft } from "lucide-react";
import { Link } from "react-router";
import { FadeIn } from "@/components/helpers/FadeIn";

const Blog = () => {
  return (
    <main
      id="main-content"
      className="mx-auto flex w-full max-w-[820px] flex-col space-y-6 px-5 pb-12 pt-28"
    >
      <FadeIn yOffset={10} duration={0.4}>
        <Link
          to="/"
          className="nav-link -ml-3 flex min-h-11 w-fit items-center gap-2 sm:min-h-0"
        >
          <ChevronLeft size={16} strokeWidth={2.25} aria-hidden="true" /> Back
          to Home
        </Link>
      </FadeIn>
      <FadeIn
        delay={0.1}
        yOffset={15}
        duration={0.5}
        className="flex flex-col gap-2"
      >
        <h1 className="text-[clamp(1.625rem,3vw,2rem)] font-normal tracking-tight text-balance">
          All Blogs
        </h1>
        <p className="max-w-[65ch] text-base text-muted-foreground">
          {blogs.length === 0
            ? "No posts yet. Notes from labs and projects will appear here."
            : "I like documenting things along the way\u2026"}
        </p>
      </FadeIn>
      <div className="mt-4 flex flex-col gap-4">
        {blogs.length === 0 ? (
          <div className="glass flex flex-col items-start gap-4 p-6">
            <p className="max-w-[60ch] text-base text-muted-foreground">
              Write-ups on cybersecurity labs, networking setups, and project
              notes will be published here.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/projects" className="btn-primary min-h-11 sm:min-h-0">
                View Projects
              </Link>
              <Link to="/contact" className="btn-glass min-h-11 sm:min-h-0">
                Contact
              </Link>
            </div>
          </div>
        ) : (
          blogs.map((blog, idx) => (
            <FadeIn key={blog.title} delay={0.15 + idx * 0.05} yOffset={20}>
              <BlogCard {...blog} />
            </FadeIn>
          ))
        )}
      </div>
    </main>
  );
};

export default Blog;
