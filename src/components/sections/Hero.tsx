import { FaGithub, FaLinkedin } from "react-icons/fa";

const socialLinks = [
  {
    href: "https://github.com/NewbieSoftwarePro",
    label: "GitHub",
    icon: FaGithub,
  },
  {
    href: "https://linkedin.com/in/wajihaaslam/",
    label: "LinkedIn",
    icon: FaLinkedin,
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex min-h-[calc(100vh-4rem)] items-center px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-secondary sm:text-base">
            Hello, I&apos;m
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Wajiha{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Aslam
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-foreground/80 sm:text-lg">
            AI &amp; Machine Learning Engineer | Computer Vision • Generative
            AI • Data Analytics
          </p>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-foreground/70 sm:text-base">
            I build intelligent AI systems that turn complex data into real-world
            impact — leveraging machine learning, deep learning, computer vision,
            and modern AI frameworks to solve meaningful problems at scale.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-primary/90 sm:text-base"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border-2 border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10 sm:text-base"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-lg p-2 text-foreground/70 transition-colors hover:bg-primary/10 hover:text-primary"
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div
            aria-hidden="true"
            className="relative flex aspect-square w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 shadow-lg dark:border-slate-700/80 sm:max-w-md lg:max-w-lg"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.15),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(139,92,246,0.15),transparent_50%)]" />
            <div className="relative flex flex-col items-center gap-3 px-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-md sm:h-24 sm:w-24">
                <span className="text-3xl font-bold text-white sm:text-4xl">
                  WA
                </span>
              </div>
              <p className="text-sm font-medium text-foreground/50 sm:text-base">
                Illustration / graphic placeholder
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
