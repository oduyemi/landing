"use client";
import { ArrowDownRight, ArrowUpRight, Braces, Utensils, Lightbulb, MessageCircle, Terminal } from "lucide-react";
import { Reveal } from "./Reveal";


const interests = [
  { icon: Lightbulb, label: "New ideas", note: "Always collecting" },
  { icon: Braces, label: "Side projects", note: "A growing list" },
  { icon: Utensils, label: "Finger lickers & code", note: "A reliable pairing" },
  { icon: Terminal, label: "AI debates", note: "I usually disagree" },
];


export const Personality = () => {
  return (
    <section className="relative overflow-hidden bg-white py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="mt-12 grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <div className="relative">
              <h2 className="max-w-3xl text-[3.5rem] font-semibold leading-[0.98] tracking-[-0.075em] text-neutral-950 sm:text-7xl lg:text-[6.5rem]">
                I take my
                <br />
                work seriously.
                <br />
                <span className="font-serif font-normal italic text-neutral-400">
                  Myself? Not so much.
                </span>
              </h2>

              <div className="mt-12 flex items-start gap-5">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white">
                  {/* <Sparkles size={17} strokeWidth={1.5} /> */}
                </span>

                <p className="max-w-lg text-base leading-8 text-neutral-600 sm:text-lg">
                  Outside work, I'm usually learning something new,
                  following an interesting idea down a rabbit hole, or
                  starting a side project that seemed absolutely essential
                  at the time.
                </p>
              </div>

              <div className="mt-10 flex items-center gap-3 text-neutral-300">
                <span className="h-px w-12 bg-neutral-200" />
                <span className="font-mono text-[9px] uppercase tracking-[0.16em]">
                  Curiosity is a lifestyle
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative lg:pt-4">
              <div className="relative border border-neutral-200 bg-[#fafafa] p-5 sm:p-7">
                <div className="mb-7 flex items-center justify-between border-b border-neutral-200 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-950 text-white">
                      <MessageCircle size={15} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-neutral-800">
                        A typical conversation
                      </p>
                      <p className="mt-0.5 text-[9px] uppercase tracking-[0.13em] text-neutral-400">
                        Human vs. AI
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-[9px] text-neutral-400">
                    01:42 AM
                  </span>
                </div>

                <div className="space-y-5">
                  <div className="ml-auto max-w-[88%]">
                    <p className="mb-2 text-right font-mono text-[9px] uppercase tracking-[0.13em] text-neutral-400">
                      Me
                    </p>
                    <div className="bg-neutral-950 px-4 py-3.5 text-sm leading-6 text-white">
                      I think there's a better way to approach this.
                    </div>
                  </div>

                  <div className="max-w-[88%]">
                    <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.13em] text-neutral-400">
                      AI
                    </p>
                    <div className="border border-neutral-200 bg-white px-4 py-3.5 text-sm leading-6 text-neutral-600">
                      Here's a solution that should work perfectly.
                    </div>
                  </div>

                  <div className="ml-auto max-w-[88%]">
                    <p className="mb-2 text-right font-mono text-[9px] uppercase tracking-[0.13em] text-neutral-400">
                      Me, again
                    </p>
                    <div className="bg-neutral-950 px-4 py-3.5 text-sm leading-6 text-white">
                      That's not what I asked. Let's try that again.
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-neutral-200 pt-4">
                  <span className="text-[10px] text-neutral-400">
                    The discussion is ongoing.
                  </span>
                  <span className="flex items-center gap-1.5 text-[10px] font-medium text-neutral-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-neutral-950" />
                    Still debating
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-7 -left-4 hidden -rotate-6 items-center gap-2 bg-white px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:flex">
                <ArrowDownRight size={15} className="text-neutral-400" />
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-500">
                  Probably another side project
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <div className="mt-28 border-t border-neutral-200 pt-8 sm:mt-36">
            <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-neutral-400">
                  Things that keep me curious
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.05em] text-neutral-950 sm:text-3xl">
                  Outside the usual routine.
                </h3>
              </div>

              <ArrowUpRight
                size={20}
                strokeWidth={1.3}
                className="text-neutral-300"
              />
            </div>

            <div className="grid grid-cols-2 gap-px overflow-hidden border border-neutral-200 bg-neutral-200 sm:grid-cols-4">
              {interests.map(({ icon: Icon, label, note }, index) => (
                <div
                  key={label}
                  className="group relative min-h-[150px] bg-white p-5 transition-colors duration-300 hover:bg-neutral-50 sm:min-h-[175px] sm:p-7"
                >
                  <div className="flex items-start justify-between">
                    <Icon
                      size={20}
                      strokeWidth={1.4}
                      className="text-neutral-400 transition-colors duration-300 group-hover:text-neutral-950"
                    />
                    <span className="font-mono text-[9px] text-neutral-300">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="mt-9">
                    <p className="text-sm font-semibold tracking-[-0.02em] text-neutral-900">
                      {label}
                    </p>
                    <p className="mt-1.5 text-[10px] text-neutral-400">
                      {note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
