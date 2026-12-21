"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Terminal } from "lucide-react";


const highlights = [
  { value: "6+", label: "Years making software do useful things" },
  { value: "02", label: "Startups led as Lead Developer" },
  { value: "∞", label: "Ideas that probably need a Git repo" },
];

const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Vue",
  "Node.js",
  "Go",
  "Python",
  "Java",
  "PostgreSQL",
  "MongoDB",
];

export function AboutMe() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="overflow-hidden bg-white px-5 py-20 text-neutral-950 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.7 }}
            className="relative mx-auto w-full max-w-[490px] lg:mx-0"
          >
            <div className="relative aspect-[4/4.5] overflow-hidden bg-neutral-100">
              <Image
                src="/images/dp.jpg"
                alt="Yẹmí, software engineer and technology leader"
                fill
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.035]"
              />
            </div>

            <div className="absolute -bottom-5 -right-2 flex max-w-[230px] items-center gap-3 bg-neutral-950 px-5 py-4 text-white sm:-right-5">
              <p className="text-xs leading-5">
                Equal parts engineering and &quot;wait, hear me out...&quot;
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-neutral-400">
              <span>Yẹmí / Software engineer</span>
              <span>Probably debugging</span>
            </div>
          </motion.div>

          {/* The actual introduction */}
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.1 }}
            className="lg:py-4"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Hello, I&apos;m Yẹmí.
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.065em] sm:text-5xl xl:text-[4.25rem]">
              I make computers
              <br />
              <span className="text-neutral-300">
                do interesting things.
              </span>
            </h2>

            <div className="mt-7 max-w-xl space-y-4 text-[15px] leading-8 text-neutral-600">
              <p>
                I&apos;m a software engineer with 6+ years of experience
                building digital products, solving technical problems and
                occasionally wondering why a perfectly reasonable feature
                request has become a three-day adventure.
              </p>

              <p>
                I&apos;ve led development in two startups, and I currently
                serve as CTO at{" "}
                <Link
                  href="https://artisanerytech.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-black"
                >
                  Artisanery Tech
                </Link>
                , where the focus is on building useful, well-engineered
                technology.
              </p>

              <p>
                I&apos;m also growing{" "}
                <Link
                  href="https://progrowing.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-black"
                >
                  ProGrowing Africa
                </Link>
                , taking a mentorship initiative towards a bigger mission:
                helping more people find their footing in tech.
              </p>
            </div>

            {/* Personality note */}
            <div className="mt-8 flex max-w-xl items-start gap-3 border-l-2 border-neutral-950 pl-4">
              <p className="text-sm italic leading-7 text-neutral-500">
                Outside work? I&apos;m probably learning something new,
                arguing with AI, planning a side project or explaining to
                myself why this particular idea is definitely the last one.
                (It rarely is.)
              </p>
            </div>

            {/* Technology signature */}
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-neutral-200 pt-5">
              <Terminal size={15} className="text-neutral-400" />
              <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                In my toolbox
              </span>
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-medium text-neutral-700"
                >
                  {tech}
                </span>
              ))}
              <span className="text-xs text-neutral-400">and more...</span>
            </div>

            <Link
              href="https://oduyemi.dev/about"
              target="_blank"
              className="group mt-9 inline-flex items-center gap-3 border-b border-neutral-950 pb-3 text-sm font-semibold transition-all hover:gap-5"
            >
              There's more to the story
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

        {/* Credibility strip */}
        <div className="mt-20 grid grid-cols-1 border-y border-neutral-200 sm:grid-cols-3">
          {highlights.map((item, index) => (
            <div
              key={item.label}
              className={`flex items-center gap-5 py-6 ${
                index > 0
                  ? "border-t border-neutral-200 sm:border-l sm:border-t-0 sm:pl-8"
                  : "sm:pr-8"
              }`}
            >
              <span className="text-4xl font-semibold tracking-[-0.07em]">
                {item.value}
              </span>
              <span className="max-w-[150px] text-xs leading-5 text-neutral-500">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
