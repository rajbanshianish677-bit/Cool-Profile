import { blogs } from "@/data/blog";
import BlogCard from "./BlogCard";
import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import { FadeIn } from "./helpers/FadeIn";

const BlogSection = () => {
  if (blogs.length === 0) return null;
  // pinned first, then newest first, top 2
  const recentBlogs = [...blogs]
    .sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    })
    .slice(0, 2);

  return (
    <section id="blogs" className="w-full space-y-6">
      <p className="section-title">Blogs</p>
      <div className="flex flex-col gap-4">
        {recentBlogs.map((blog, index) => (
          <FadeIn
            key={blog.title}
            delay={index * 0.06}
            yOffset={16}
            duration={0.45}
          >
            <BlogCard {...blog} />
          </FadeIn>
        ))}
      </div>
      <div className="flex justify-center pt-4">
        <Link to="/blogs" className="btn-glass">
          View all Blogs ({blogs.length})
          <ChevronRight className="nudge-right" size={14} strokeWidth={2.25} />
        </Link>
      </div>
    </section>
  );
};

export default BlogSection;
