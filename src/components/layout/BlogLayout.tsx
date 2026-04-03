import { LogOut, SquarePen } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { buttonVariants } from "@/components/ui/button-variants";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
];

export function BlogLayout() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none fixed inset-0 -z-20 bg-background" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]" />
      <div className="pointer-events-none fixed -left-20 top-0 -z-10 h-80 w-80 rounded-full bg-[#ead7c3]/55 blur-3xl dark:bg-[#735f52]/20" />
      <div className="pointer-events-none fixed -right-16 top-40 -z-10 h-80 w-80 rounded-full bg-[#d8e7df]/50 blur-3xl dark:bg-[#4b5f67]/20" />

      <header className="sticky top-0 z-30 border-b border-foreground/10 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground/10 bg-foreground text-sm font-semibold text-background">
                BN
              </span>
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
                  Blog Notes
                </p>
                <p className="text-base font-semibold tracking-tight text-foreground">
                  Editorial Frontend
                </p>
              </div>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "rounded-full px-4 py-2 text-sm font-medium transition",
                      isActive
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {!isLoading && isAuthenticated && (
              <>
                <div className="hidden rounded-full border border-border/80 bg-background/70 px-4 py-2 text-right md:block">
                  <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                    Signed in
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {user?.preferred_username}
                  </p>
                </div>
                <Link
                  to="/create-post"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "hidden rounded-full md:inline-flex"
                  )}
                >
                  <SquarePen className="mr-1 size-4" />
                  Create post
                </Link>
              </>
            )}

            {!isLoading && !isAuthenticated && (
              <Link
                to="/login"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "hidden rounded-full md:inline-flex"
                )}
              >
                Log in
              </Link>
            )}

            <ThemeToggle />

            {!isLoading && isAuthenticated && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="rounded-full"
                onClick={logout}
                aria-label="Log out"
                title="Log out"
              >
                <LogOut />
              </Button>
            )}
          </div>
          </div>

          <nav className="flex items-center gap-1 md:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition",
                    isActive
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        <Outlet />
      </main>

      <footer className="relative z-10 mt-20 border-t border-foreground/10 bg-background/80">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_0.8fr_0.9fr] lg:px-8">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              Built for thoughtful reading
            </p>
            <h2 className="max-w-md text-2xl font-semibold tracking-tight text-foreground">
              A small editorial playground for interface systems, product
              writing, and clean frontend craft.
            </h2>
          </div>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              Explore
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/" className="hover:text-foreground">
                Latest posts
              </Link>
              <Link to="/about" className="hover:text-foreground">
                About this site
              </Link>
              <Link to="/login" className="hover:text-foreground">
                Account access
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
              Notes
            </p>
            <p className="text-sm leading-6 text-muted-foreground">
              Theme preference is saved locally so the reading atmosphere stays
              consistent when you come back.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
