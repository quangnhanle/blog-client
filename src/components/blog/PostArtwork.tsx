import { cn } from "@/lib/utils";
import type { BlogPost } from "@/data/posts";

interface PostArtworkProps {
  post: BlogPost;
  size?: "card" | "hero";
  className?: string;
}

export function PostArtwork({
  post,
  size = "card",
  className,
}: PostArtworkProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-black/10 text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
        size === "hero" ? "aspect-[16/10] p-6 sm:p-10" : "aspect-[4/3] p-4",
        post.paletteClassName,
        className
      )}
    >
      <div className="absolute -left-10 top-8 h-28 w-28 rounded-full bg-white/45 blur-3xl" />
      <div className="absolute -right-4 top-2 h-40 w-40 rounded-full border border-black/10 bg-white/20" />
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/10 to-transparent" />
      <div className="relative flex h-full flex-col justify-between">
        <span className="inline-flex w-fit rounded-full border border-black/10 bg-black/5 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-black/70">
          {post.category}
        </span>
        <div className="space-y-2">
          <p
            className={cn(
              "max-w-[14ch] font-semibold tracking-tight text-black/80",
              size === "hero" ? "text-4xl sm:text-6xl" : "text-2xl"
            )}
          >
            {post.heroLabel}
          </p>
          <div className="h-px w-16 bg-black/20" />
        </div>
      </div>
    </div>
  );
}
