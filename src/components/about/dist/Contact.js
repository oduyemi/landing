"use client";
"use strict";
exports.__esModule = true;
exports.AboutContact = void 0;
var link_1 = require("next/link");
var lucide_react_1 = require("lucide-react");
var Reveal_1 = require("./Reveal");
var Eyebrow_1 = require("./Eyebrow");
exports.AboutContact = function () {
    return (React.createElement("section", { className: "bg-neutral-950 px-6 py-24 text-white sm:px-10 sm:py-32 lg:px-16" },
        React.createElement(Reveal_1.Reveal, { className: "mx-auto max-w-7xl" },
            React.createElement("div", { className: "flex flex-col justify-between gap-12 md:flex-row md:items-end" },
                React.createElement("div", null,
                    React.createElement(Eyebrow_1.Eyebrow, null, "Something interesting ahead?"),
                    React.createElement("h2", { className: "max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.07em] sm:text-6xl md:text-7xl" },
                        "Let's build",
                        React.createElement("br", null),
                        "something meaningful."),
                    React.createElement("p", { className: "mt-7 max-w-lg text-sm leading-7 text-neutral-400" }, "Have an interesting product, a challenging engineering problem or an idea you'd like to explore? I'd be glad to hear about it.")),
                React.createElement(link_1["default"], { href: "mailto:hello@oduyemi.dev", className: "group inline-flex w-fit shrink-0 items-center gap-4 border border-white/30 px-6 py-4 text-sm transition-colors hover:bg-white hover:text-neutral-950" },
                    "Start a conversation",
                    React.createElement(lucide_react_1.ArrowUpRight, { size: 17, className: "transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" }))))));
};
