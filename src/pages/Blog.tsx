import BlogCard from "@/components/BlogCard";
import { blogs } from "@/data/blog";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { FadeIn } from "@/components/helpers/FadeIn";

const Blog = () => {
  const navigate = useNavigate();

  return (
    <main className="mx-auto flex w-full max-w-[820px] flex-col space-y-6 px-5 pb-12 pt-28">
      <FadeIn yOffset={10} duration={0.4}>
        <button
          onClick={() => navigate("/")}
          className="nav-link -ml-3 flex w-fit cursor-pointer items-center gap-2"
        >
          <ChevronLeft size={16} strokeWidth={2.25} /> Back to Home
        </button>
      </FadeIn>
      <FadeIn
        delay={0.1}
        yOffset={15}
        duration={0.5}
        className="flex flex-col gap-2"
      >
        <h1 className="text-[26px] font-normal tracking-tight">All Blogs</h1>
        <p className="text-sm text-muted-foreground">
          {blogs.length === 0
            ? "No posts yet. Notes from labs and projects will appear here."
            : "I like documenting things along the way -"}
        </p>
      </FadeIn>
      <div className="mt-4 flex flex-col gap-4">
        {blogs.map((blog, idx) => (
          <FadeIn key={blog.title} delay={0.15 + idx * 0.05} yOffset={20}>
            <BlogCard {...blog} />
          </FadeIn>
        ))}
      </div>
    </main>
  );
};

export default Blog;
