"use client";
"use strict";
exports.__esModule = true;
exports.AboutMe = void 0;
var image_1 = require("next/image");
var link_1 = require("next/link");
var framer_motion_1 = require("framer-motion");
var lucide_react_1 = require("lucide-react");
var highlights = [
    { value: "6+", label: "Years making software do useful things" },
    { value: "02", label: "Startups led as Lead Developer" },
    { value: "∞", label: "Ideas that probably need a Git repo" },
];
var technologies = [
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
function AboutMe() {
    var reduceMotion = framer_motion_1.useReducedMotion();
    return (React.createElement("section", { id: "about", className: "overflow-hidden bg-white px-5 py-20 text-neutral-950 sm:px-8 sm:py-28 lg:px-12" },
        React.createElement("div", { className: "mx-auto max-w-7xl" },
            React.createElement("div", { className: "grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20" },
                React.createElement(framer_motion_1.motion.div, { initial: { opacity: 0, y: reduceMotion ? 0 : 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: reduceMotion ? 0 : 0.7 }, className: "relative mx-auto w-full max-w-[490px] lg:mx-0" },
                    React.createElement("div", { className: "relative aspect-[4/4.5] overflow-hidden bg-neutral-100" },
                        React.createElement(image_1["default"], { src: "/images/dp.jpg", alt: "Y\u1EB9m\u00ED, software engineer and technology leader", fill: true, sizes: "(max-width: 1024px) 90vw, 42vw", className: "object-cover transition-transform duration-700 hover:scale-[1.035]" })),
                    React.createElement("div", { className: "absolute -bottom-5 -right-2 flex max-w-[230px] items-center gap-3 bg-neutral-950 px-5 py-4 text-white sm:-right-5" },
                        React.createElement("p", { className: "text-xs leading-5" }, "Equal parts engineering and \"wait, hear me out...\"")),
                    React.createElement("div", { className: "mt-10 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-neutral-400" },
                        React.createElement("span", null, "Y\u1EB9m\u00ED / Software engineer"),
                        React.createElement("span", null, "Probably debugging"))),
                React.createElement(framer_motion_1.motion.div, { initial: { opacity: 0, y: reduceMotion ? 0 : 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: reduceMotion ? 0 : 0.7, delay: 0.1 }, className: "lg:py-4" },
                    React.createElement("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400" }, "Hello, I'm Y\u1EB9m\u00ED."),
                    React.createElement("h2", { className: "mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.065em] sm:text-5xl xl:text-[4.25rem]" },
                        "I make computers",
                        React.createElement("br", null),
                        React.createElement("span", { className: "text-neutral-300" }, "do interesting things.")),
                    React.createElement("div", { className: "mt-7 max-w-xl space-y-4 text-[15px] leading-8 text-neutral-600" },
                        React.createElement("p", null, "I'm a software engineer with 6+ years of experience building digital products, solving technical problems and occasionally wondering why a perfectly reasonable feature request has become a three-day adventure."),
                        React.createElement("p", null,
                            "I've led development in two startups, and I currently serve as CTO at",
                            " ",
                            React.createElement(link_1["default"], { href: "https://artisanerytech.com", target: "_blank", rel: "noopener noreferrer", className: "font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-black" }, "Artisanery Tech"),
                            ", where the focus is on building useful, well-engineered technology."),
                        React.createElement("p", null,
                            "I'm also growing",
                            " ",
                            React.createElement(link_1["default"], { href: "https://progrowing.org", target: "_blank", rel: "noopener noreferrer", className: "font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-black" }, "ProGrowing Africa"),
                            ", taking a mentorship initiative towards a bigger mission: helping more people find their footing in tech.")),
                    React.createElement("div", { className: "mt-8 flex max-w-xl items-start gap-3 border-l-2 border-neutral-950 pl-4" },
                        React.createElement("p", { className: "text-sm italic leading-7 text-neutral-500" }, "Outside work? I'm probably learning something new, arguing with AI, planning a side project or explaining to myself why this particular idea is definitely the last one. (It rarely is.)")),
                    React.createElement("div", { className: "mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-neutral-200 pt-5" },
                        React.createElement(lucide_react_1.Terminal, { size: 15, className: "text-neutral-400" }),
                        React.createElement("span", { className: "mr-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400" }, "In my toolbox"),
                        technologies.map(function (tech) { return (React.createElement("span", { key: tech, className: "text-xs font-medium text-neutral-700" }, tech)); }),
                        React.createElement("span", { className: "text-xs text-neutral-400" }, "and more...")),
                    React.createElement(link_1["default"], { href: "https://oduyemi.dev/about", target: "_blank", className: "group mt-9 inline-flex items-center gap-3 border-b border-neutral-950 pb-3 text-sm font-semibold transition-all hover:gap-5" },
                        "There's more to the story",
                        React.createElement(lucide_react_1.ArrowUpRight, { size: 17, className: "transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" })))),
            React.createElement("div", { className: "mt-20 grid grid-cols-1 border-y border-neutral-200 sm:grid-cols-3" }, highlights.map(function (item, index) { return (React.createElement("div", { key: item.label, className: "flex items-center gap-5 py-6 " + (index > 0
                    ? "border-t border-neutral-200 sm:border-l sm:border-t-0 sm:pl-8"
                    : "sm:pr-8") },
                React.createElement("span", { className: "text-4xl font-semibold tracking-[-0.07em]" }, item.value),
                React.createElement("span", { className: "max-w-[150px] text-xs leading-5 text-neutral-500" }, item.label))); })))));
}
exports.AboutMe = AboutMe;
