import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { BlogCard } from "@/components/blog/BlogCard";
import { PostArtwork } from "@/components/blog/PostArtwork";
import { buttonVariants } from "@/components/ui/button-variants";
import { blogPosts, featuredPost } from "@/data/posts";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { user, isAuthenticated } = useAuth();
  const latestPosts = blogPosts.slice(1);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-12 sm:px-6 lg:px-8">
      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
            Frontend blog concept
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            A blog homepage shaped for reading, not just browsing.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Explore a warm editorial layout with reusable blog cards, a clean
            detail template, a simple about page, and a light or dark reading
            atmosphere that stays consistent across the whole site.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to={`/posts/${featuredPost.slug}`}
              className={cn(buttonVariants({ size: "lg" }), "rounded-full")}
            >
              Read featured post
            </Link>
            <Link
              to="/about"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-full"
              )}
            >
              About the project
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-[28px] border border-foreground/10 bg-background/80 p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              Pages
            </p>
            <p className="mt-4 text-4xl font-semibold tracking-tight text-foreground">
              3
            </p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Home, detail, and about pages share the same header, footer, and
              visual language.
            </p>
          </article>

          <article className="rounded-[28px] border border-foreground/10 bg-background/80 p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              Theme
            </p>
            <p className="mt-4 text-4xl font-semibold tracking-tight text-foreground">
              2
            </p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Light and dark modes are available from the header and saved in
              local storage.
            </p>
          </article>

          <article className="rounded-[28px] border border-foreground/10 bg-background/80 p-6 shadow-sm sm:col-span-2">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              Session
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm leading-6 text-muted-foreground sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-lg font-semibold tracking-tight text-foreground">
                  {isAuthenticated
                    ? `Welcome back, ${user?.preferred_username}.`
                    : "You are browsing the public blog shell."}
                </p>
                <p>
                  {isAuthenticated
                    ? "Your authenticated create-post route is still available from the header."
                    : "Log in to access the protected writing screen."}
                </p>
              </div>
              {isAuthenticated && (
                <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                  Roles: {user?.roles.join(", ") || "None"}
                </p>
              )}
            </div>
          </article>
        </div>
      </section>

      <section>
        <Link
          to={`/posts/${featuredPost.slug}`}
          className="group grid gap-6 rounded-[36px] border border-foreground/10 bg-background/80 p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/5 lg:grid-cols-[1.1fr_0.9fr] lg:p-6"
        >
          <PostArtwork post={featuredPost} size="hero" className="h-full" />

          <div className="flex flex-col justify-between gap-6 px-2 py-2 lg:px-4 lg:py-4">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
                Featured story
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {featuredPost.title}
              </h2>
              <p className="max-w-xl text-base leading-7 text-muted-foreground">
                {featuredPost.summary}
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap gap-2">
                {featuredPost.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-muted/35 px-3 py-1 text-sm text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-border/80 pt-5 text-sm text-muted-foreground">
                <div>
                  <p className="font-medium text-foreground">
                    {featuredPost.author.name}
                  </p>
                  <p>
                    {featuredPost.publishedAt} · {featuredPost.readTime}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 font-medium text-foreground">
                  Open article
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </div>
        </Link>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              Latest writing
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
              Reusable cards for the rest of the archive
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            The secondary grid uses the same card structure with lighter visual
            weight, making it easy to extend the library as more posts are
            added.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
