"use client";
"use strict";
exports.__esModule = true;
exports.AboutHero = void 0;
var image_1 = require("next/image");
var link_1 = require("next/link");
var lucide_react_1 = require("lucide-react");
var socials = [
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/opeyemi-oduyemi-bba776124/",
        icon: lucide_react_1.Linkedin
    },
    {
        label: "GitHub",
        href: "https://github.com/oduyemi",
        icon: lucide_react_1.Github
    },
    {
        label: "X",
        href: "https://x.com/oduyemi_",
        icon: lucide_react_1.X
    },
    {
        label: "Instagram",
        href: "https://instagram.com/hopyrane",
        icon: lucide_react_1.Instagram
    },
    {
        label: "Blog",
        href: "https://oduyemi.hashnode.dev",
        icon: lucide_react_1.Globe
    },
    {
        label: "Email",
        href: "mailto:hello@oduyemi.dev",
        icon: lucide_react_1.Mail
    },
];
exports.AboutHero = function () {
    return (React.createElement("section", { className: "relative overflow-hidden bg-[#fafafa] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24" },
        React.createElement("div", { className: "mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_0.9fr] lg:gap-20" },
            React.createElement("div", { className: "relative z-10" },
                React.createElement("h1", { className: "text-6xl font-semibold leading-[0.88] tracking-[-0.075em] text-neutral-950 sm:text-7xl lg:text-[6.8rem]" },
                    "Meet",
                    " ",
                    React.createElement("span", { className: "font-serif font-normal italic text-neutral-400" }, "Y\u1EB9m\u00ED.")),
                React.createElement("div", { className: "mt-6 max-w-xl" },
                    React.createElement("p", { className: "text-lg font-medium leading-[1.75] text-neutral-800 sm:text-xl" }, "I'm a software engineer, technical leader and curious mind who occasionally overthinks interesting problems. I build products, shape architecture, lead engineering teams and sometimes have to remind myself that not every good idea needs to become a side project. I believe great software should be thoughtful, useful and, preferably, not give anyone a headache."),
                    React.createElement("p", { className: "mt-4 text-sm leading-8 text-neutral-500 sm:text-base" }, "Beyond engineering, I enjoy teaching and helping people grow in tech. What began as a mentorship initiative is evolving into a tech school. Apparently, sharing knowledge wasn't enough; I had to build an institution around it too.")),
                React.createElement("div", { className: "mt-7 flex flex-wrap items-center gap-6" },
                    React.createElement("a", { href: "mailto:hello@oduyemi.dev", className: "group inline-flex items-center gap-3 rounded-full bg-neutral-950 px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-neutral-700 hover:shadow-lg hover:shadow-neutral-950/10" },
                        "Let's talk",
                        React.createElement(lucide_react_1.ArrowUpRight, { size: 16, className: "transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" })),
                    React.createElement(link_1["default"], { href: "https://www.oduyemi.dev/about#career-journey", target: "_blank", className: "group inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950" },
                        "More about me",
                        React.createElement(lucide_react_1.ArrowDown, { size: 15, className: "transition-transform duration-300 group-hover:translate-y-1" }))),
                React.createElement("div", { className: "mt-4 border-t border-neutral-200 pt-5" },
                    React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-5" },
                        React.createElement("span", { className: "text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400" }, "I'm rusty with social media but you can find me around the internet"),
                        React.createElement("div", { className: "flex items-center gap-2" }, socials.map(function (_a) {
                            var label = _a.label, href = _a.href, Icon = _a.icon;
                            return (React.createElement("a", { key: label, href: href, target: href.startsWith("mailto:") ? undefined : "_blank", rel: href.startsWith("mailto:")
                                    ? undefined
                                    : "noopener noreferrer", "aria-label": label, title: label, className: "flex h-9 w-9 items-center justify-center rounded-full text-neutral-400 transition-all duration-300 hover:-translate-y-1 hover:bg-neutral-950 hover:text-white" },
                                React.createElement(Icon, { size: 16, strokeWidth: 1.7 })));
                        }))))),
            React.createElement("div", { className: "relative mx-auto w-full max-w-[520px] pb-12 lg:ml-auto" },
                React.createElement("div", { "aria-hidden": "true", className: "absolute -right-5 top-0 h-3/4 w-3/4 rounded-t-full bg-neutral-100 sm:-right-8" }),
                React.createElement("div", { className: "relative aspect-[5/5.5] w-[82%] overflow-hidden rounded-2xl bg-neutral-200" },
                    React.createElement(image_1["default"], { src: "/images/opy.jpeg", alt: "Portrait of Y\u1EB9m\u00ED", fill: true, priority: true, sizes: "(max-width: 1024px) 75vw, 420px", className: "object-cover transition-transform duration-700 hover:scale-[1.025]" }),
                    React.createElement("div", { className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/40 to-transparent px-5 pb-5 pt-16" },
                        React.createElement("p", { className: "text-[10px] font-medium uppercase tracking-[0.2em] text-white/80" }, "Opeyemi Oduyemi"))),
                React.createElement("div", { className: "absolute -right-1 top-8 aspect-[4/5] w-[29%] overflow-hidden rounded-xl border-[5px] border-[#fafafa] bg-neutral-200 shadow-xl shadow-neutral-950/10 sm:-right-3 sm:border-[6px]" },
                    React.createElement(image_1["default"], { src: "/images/me.jpeg", alt: "Y\u1EB9m\u00ED at work", fill: true, sizes: "150px", className: "object-cover transition-transform duration-700 hover:scale-105" })),
                React.createElement("div", { className: "absolute -bottom-1 right-0 z-10 w-[76%] overflow-hidden rounded-xl border-[5px] border-[#fafafa] bg-neutral-950 shadow-2xl shadow-neutral-950/15 sm:-bottom-4 sm:border-[7px]" },
                    React.createElement("div", { className: "relative aspect-video" },
                        React.createElement("iframe", { src: "https://www.youtube.com/embed/Ku-XgxbmB2o?si=o9GBeekJb1HIDvjI", title: "A little more about Y\u1EB9m\u00ED", allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share", referrerPolicy: "strict-origin-when-cross-origin", allowFullScreen: true, loading: "lazy", className: "absolute inset-0 h-full w-full" }))),
                React.createElement("div", { className: "absolute -left-3 bottom-20 z-10 hidden aspect-square w-[18%] overflow-hidden rounded-xl border-[5px] border-[#fafafa] bg-neutral-200 shadow-lg shadow-neutral-950/10 sm:block" },
                    React.createElement(image_1["default"], { src: "/images/pink.jpg", alt: "Y\u1EB9m\u00ED", fill: true, sizes: "100px", className: "object-cover" })),
                React.createElement("div", { className: "absolute -bottom-10 left-0 flex items-center gap-2" },
                    React.createElement("span", { className: "h-px w-6 bg-neutral-400" }),
                    React.createElement("p", { className: "text-[9px] font-medium uppercase tracking-[0.2em] text-neutral-400" }, "Engineer \u00B7 Technical Leader \u00B7 Mentor"))))));
};
