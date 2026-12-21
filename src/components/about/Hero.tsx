"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Instagram, Linkedin, Mail, Globe, X as Twitter } from "lucide-react";


const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/opeyemi-oduyemi-bba776124/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/oduyemi",
    icon: Github,
  },
  {
    label: "X",
    href: "https://x.com/oduyemi_",
    icon: Twitter,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/hopyrane",
    icon: Instagram,
  },
  {
    label: "Blog",
    href: "https://oduyemi.hashnode.dev",
    icon: Globe,
  },
  {
    label: "Email",
    href: "mailto:hello@oduyemi.dev",
    icon: Mail,
  },
];

export const AboutHero = () => {
  return (
    <section className="relative overflow-hidden bg-[#fafafa] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
        <div className="relative z-10">
          <h1 className="text-6xl font-semibold leading-[0.88] tracking-[-0.075em] text-neutral-950 sm:text-7xl lg:text-[6.8rem]">
            Meet{" "}
            <span className="font-serif font-normal italic text-neutral-400">
              Yẹmí.
            </span>
          </h1>

          <div className="mt-6 max-w-xl">
            <p className="text-lg font-medium leading-[1.75] text-neutral-800 sm:text-xl">
              I'm a software engineer, technical leader and curious mind
              who occasionally overthinks interesting problems. I build
              products, shape architecture, lead engineering teams and
              sometimes have to remind myself that not every good idea
              needs to become a side project. I believe great software
              should be thoughtful, useful and, preferably, not give
              anyone a headache.
            </p>

            <p className="mt-4 text-sm leading-8 text-neutral-500 sm:text-base">
              Beyond engineering, I enjoy teaching and helping people grow
              in tech. What began as a mentorship initiative is evolving
              into a tech school. Apparently, sharing knowledge wasn't
              enough; I had to build an institution around it too.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-6">
            <a
              href="mailto:hello@oduyemi.dev"
              className="group inline-flex items-center gap-3 rounded-full bg-neutral-950 px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-neutral-700 hover:shadow-lg hover:shadow-neutral-950/10"
            >
              Let's talk
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <Link
              href="https://www.oduyemi.dev/about#career-journey"
              target="_blank"
              className="group inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            >
              More about me
              <ArrowDown
                size={15}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </Link>
          </div>

          <div className="mt-4 border-t border-neutral-200 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400">
                I'm rusty with social media but you can find me around the internet
              </span>

              <div className="flex items-center gap-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={label}
                    title={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-400 transition-all duration-300 hover:-translate-y-1 hover:bg-neutral-950 hover:text-white"
                  >
                    <Icon size={16} strokeWidth={1.7} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] pb-12 lg:ml-auto">
          <div
            aria-hidden="true"
            className="absolute -right-5 top-0 h-3/4 w-3/4 rounded-t-full bg-neutral-100 sm:-right-8"
          />

          <div className="relative aspect-[5/5.5] w-[82%] overflow-hidden rounded-2xl bg-neutral-200">
            <Image
              src="/images/opy.jpeg"
              alt="Portrait of Yẹmí"
              fill
              priority
              sizes="(max-width: 1024px) 75vw, 420px"
              className="object-cover transition-transform duration-700 hover:scale-[1.025]"
            />

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/40 to-transparent px-5 pb-5 pt-16">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/80">
                Opeyemi Oduyemi
              </p>
            </div>
          </div>

          <div className="absolute -right-1 top-8 aspect-[4/5] w-[29%] overflow-hidden rounded-xl border-[5px] border-[#fafafa] bg-neutral-200 shadow-xl shadow-neutral-950/10 sm:-right-3 sm:border-[6px]">
            <Image
              src="/images/me.jpeg"
              alt="Yẹmí at work"
              fill
              sizes="150px"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-1 right-0 z-10 w-[76%] overflow-hidden rounded-xl border-[5px] border-[#fafafa] bg-neutral-950 shadow-2xl shadow-neutral-950/15 sm:-bottom-4 sm:border-[7px]">
            <div className="relative aspect-video">
              <iframe
                src="https://www.youtube.com/embed/Ku-XgxbmB2o?si=o9GBeekJb1HIDvjI"
                title="A little more about Yẹmí"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </div>

          <div className="absolute -left-3 bottom-20 z-10 hidden aspect-square w-[18%] overflow-hidden rounded-xl border-[5px] border-[#fafafa] bg-neutral-200 shadow-lg shadow-neutral-950/10 sm:block">
            <Image
              src="/images/pink.jpg"
              alt="Yẹmí"
              fill
              sizes="100px"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-10 left-0 flex items-center gap-2">
            <span className="h-px w-6 bg-neutral-400" />
            <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-neutral-400">
              Engineer · Technical Leader · Mentor
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};