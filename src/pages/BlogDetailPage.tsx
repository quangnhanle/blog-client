import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router";
import { PostArtwork } from "@/components/blog/PostArtwork";
import { buttonVariants } from "@/components/ui/button-variants";
import { getPostBySlug } from "@/data/posts";
import { cn } from "@/lib/utils";

export default function BlogDetailPage() {
  const { slug = "" } = useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <section className="mx-auto flex min-h-[60vh] w-full max-w-6xl flex-col items-start justify-center gap-6 px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
          Post not found
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">
          This article is not in the archive.
        </h1>
        <Link
          to="/"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "rounded-full"
          )}
        >
          Back home
        </Link>
      </section>
    );
  }

  return (
    <article className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/"
        className="inline-flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to all posts
      </Link>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
            {post.category}
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {post.title}
          </h1>
          <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
            {post.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-muted text-foreground">
              {post.author.initials}
            </div>
            <div>
              <p className="font-medium text-foreground">{post.author.name}</p>
              <p>{post.author.role}</p>
            </div>
            <span className="h-6 w-px bg-border" />
            <p>{post.publishedAt}</p>
            <p>{post.readTime}</p>
          </div>
        </div>

        <aside className="rounded-[32px] border border-foreground/10 bg-background/80 p-6 shadow-sm">
          <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
            Quick takeaways
          </p>
          <div className="mt-5 space-y-3">
            {post.takeaways.map((takeaway) => (
              <div
                key={takeaway}
                className="rounded-[22px] border border-border/80 bg-muted/35 p-4 text-sm leading-6 text-muted-foreground"
              >
                {takeaway}
              </div>
            ))}
          </div>
        </aside>
      </div>

      <PostArtwork post={post} size="hero" />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="space-y-10">
          <blockquote className="rounded-[32px] border border-foreground/10 bg-background/80 p-8 text-2xl font-medium leading-10 tracking-tight text-foreground shadow-sm">
            "{post.quote}"
          </blockquote>

          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                {section.heading}
              </h2>
              <div className="space-y-4 text-base leading-8 text-muted-foreground">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="space-y-6">
          <div className="rounded-[28px] border border-foreground/10 bg-background/80 p-5 shadow-sm">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              On this page
            </p>
            <div className="mt-4 space-y-3">
              {post.sections.map((section, index) => (
                <div key={section.heading} className="text-sm">
                  <p className="text-muted-foreground">0{index + 1}</p>
                  <p className="font-medium text-foreground">{section.heading}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-foreground/10 bg-background/80 p-5 shadow-sm">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              Tags
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-muted/35 px-3 py-1 text-sm text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
