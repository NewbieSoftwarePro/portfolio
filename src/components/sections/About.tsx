const stats = [
  { label: "Projects", value: "5+" },
  { label: "Research", value: "IEEE presented" },
  { label: "Experience", value: "AI Intern" },
  {
    label: "Specialization",
    value: "Computer Vision & Generative AI",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 flex justify-center lg:order-1 lg:justify-start">
          <div
            aria-hidden="true"
            className="relative flex aspect-[4/5] w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 shadow-lg dark:border-slate-700/80 sm:max-w-md"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(6,182,212,0.15),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(37,99,235,0.15),transparent_50%)]" />
            <div className="relative flex flex-col items-center gap-3 px-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-primary/40 sm:h-20 sm:w-20">
                <span className="text-2xl text-primary/60 sm:text-3xl">+</span>
              </div>
              <p className="text-sm font-medium text-foreground/50 sm:text-base">
                Illustration / image placeholder
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 flex flex-col items-center text-center lg:order-2 lg:items-start lg:text-left">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-secondary sm:text-base">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            About{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-foreground/70 sm:text-base">
            I&apos;m passionate about AI engineering and machine learning research,
            with a focus on building practical computer vision and generative AI
            solutions. I love turning cutting-edge research into systems that are
            robust, scalable, and ready for real-world deployment — from model design
            and training to integration with modern AI frameworks.
          </p>

          <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200/80 bg-surface/60 p-4 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700/80 dark:bg-surface-dark/60"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-secondary sm:text-sm">
                  {stat.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
