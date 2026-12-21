"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./Eyebrow";


export const AboutContact = () => {
  return (
    <section className="bg-neutral-950 px-6 py-24 text-white sm:px-10 sm:py-32 lg:px-16">
      <Reveal className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-12 md:flex-row md:items-end">
          <div>
            <Eyebrow>Something interesting ahead?</Eyebrow>

            <h2 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.07em] sm:text-6xl md:text-7xl">
              Let's build
              <br />
              something meaningful.
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-7 text-neutral-400">
              Have an interesting product, a challenging engineering
              problem or an idea you'd like to explore? I'd be glad to
              hear about it.
            </p>
          </div>

          <Link
            href="mailto:hello@oduyemi.dev"
            className="group inline-flex w-fit shrink-0 items-center gap-4 border border-white/30 px-6 py-4 text-sm transition-colors hover:bg-white hover:text-neutral-950"
          >
            Start a conversation
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}