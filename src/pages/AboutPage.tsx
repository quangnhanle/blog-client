const principles = [
  {
    title: "Editorial clarity",
    description:
      "Pages are structured to make long-form content feel easy to enter, scan, and finish.",
  },
  {
    title: "System discipline",
    description:
      "Reusable surfaces, measured spacing, and a small set of component patterns keep the UI consistent.",
  },
  {
    title: "Warm interaction",
    description:
      "Theme changes, hover motion, and layout rhythm add atmosphere without stealing attention from the writing.",
  },
];

const workingStyle = [
  "Design the reading path before styling individual modules.",
  "Keep dark mode calm by preserving hierarchy rather than adding contrast for its own sake.",
  "Use components that scale from featured content to archives without losing personality.",
];

export default function AboutPage() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
            About
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            This project explores what a modern blog feels like when product
            polish meets editorial restraint.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            The goal is simple: build a reading-focused frontend that still
            feels premium. That means expressive surfaces, careful spacing, and
            a component system that keeps every page aligned without making the
            experience generic.
          </p>
        </div>

        <div className="rounded-[32px] border border-foreground/10 bg-background/80 p-6 shadow-sm">
          <p className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
            Project scope
          </p>
          <div className="mt-6 space-y-4 text-sm leading-6 text-muted-foreground">
            <p>Home page with feature story, archive cards, and shared shell.</p>
            <p>Article detail page designed for breathable long-form reading.</p>
            <p>About page that introduces the thinking behind the interface.</p>
            <p>Light and dark modes that preserve the same visual hierarchy.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {principles.map((principle) => (
          <article
            key={principle.title}
            className="rounded-[28px] border border-foreground/10 bg-background/75 p-6 shadow-sm"
          >
            <p className="text-sm uppercase tracking-[0.28em] text-muted-foreground">
              Principle
            </p>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
              {principle.title}
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              {principle.description}
            </p>
          </article>
        ))}
      </div>

      <div className="grid gap-8 rounded-[36px] border border-foreground/10 bg-foreground px-6 py-8 text-background lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.32em] text-background/70">
            How we work
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            The system is designed around reading comfort first.
          </h2>
        </div>

        <div className="space-y-4">
          {workingStyle.map((item) => (
            <div
              key={item}
              className="rounded-[24px] border border-white/10 bg-white/10 p-5 text-sm leading-6 text-background/80"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
