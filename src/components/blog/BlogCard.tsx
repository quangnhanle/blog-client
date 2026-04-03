import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { PostArtwork } from "@/components/blog/PostArtwork";
import type { BlogPost } from "@/data/posts";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link to={`/posts/${post.slug}`} className="group block h-full">
      <article className="flex h-full flex-col rounded-[32px] border border-foreground/10 bg-background/80 p-3 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-foreground/15 hover:shadow-xl hover:shadow-black/5">
        <PostArtwork post={post} />

        <div className="flex flex-1 flex-col gap-4 px-3 pb-3 pt-5">
          <div className="flex items-center justify-between gap-3 text-[0.7rem] uppercase tracking-[0.28em] text-muted-foreground">
            <span>{post.publishedAt}</span>
            <span>{post.readTime}</span>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              {post.title}
            </h3>
            <p className="text-sm leading-6 text-muted-foreground">
              {post.summary}
            </p>
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-border/80 pt-4 text-sm text-foreground/80">
            <div>
              <p className="font-medium text-foreground">{post.author.name}</p>
              <p className="text-muted-foreground">{post.author.role}</p>
            </div>
            <span className="inline-flex items-center gap-1 font-medium">
              Read
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
