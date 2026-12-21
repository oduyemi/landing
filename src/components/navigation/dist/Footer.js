"use client";
"use strict";
exports.__esModule = true;
exports.Footer = void 0;
var react_1 = require("react");
var image_1 = require("next/image");
var link_1 = require("next/link");
var lucide_react_1 = require("lucide-react");
var framer_motion_1 = require("framer-motion");
var socialLinks = [
    {
        href: "https://github.com/oduyemi",
        label: "GitHub",
        icon: lucide_react_1.Github
    },
    {
        href: "https://www.linkedin.com/in/opeyemi-oduyemi-bba776124/",
        label: "LinkedIn",
        icon: lucide_react_1.Linkedin
    },
    {
        href: "mailto:hello@oduyemi.dev",
        label: "Email",
        icon: lucide_react_1.Mail
    },
    {
        href: "https://oduyemi.hashnode.dev/",
        label: "Blog",
        icon: lucide_react_1.BookOpen
    },
];
exports.Footer = function () {
    return (react_1["default"].createElement("footer", { className: "border-t border-neutral-200 bg-white" },
        react_1["default"].createElement("div", { className: "mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-12" },
            react_1["default"].createElement("div", { className: "flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between" },
                react_1["default"].createElement("div", { className: "flex flex-col gap-4" },
                    react_1["default"].createElement(link_1["default"], { href: "/", "aria-label": "Home", className: "w-fit" },
                        react_1["default"].createElement(image_1["default"], { src: "/images/logo/logo_black.png", alt: "Oduyemi", width: 140, height: 45, className: "h-auto w-28 object-contain", priority: true })),
                    react_1["default"].createElement("p", { className: "max-w-sm text-sm leading-6 text-neutral-500" }, "I build things people didn't realize they needed \u2014 until they do.")),
                react_1["default"].createElement("div", { className: "flex items-center gap-3" },
                    socialLinks.map(function (link) {
                        var Icon = link.icon;
                        return (react_1["default"].createElement(framer_motion_1.motion.a, { key: link.label, href: link.href, target: link.href.startsWith("mailto:") ? undefined : "_blank", rel: link.href.startsWith("mailto:")
                                ? undefined
                                : "noopener noreferrer", "aria-label": link.label, title: link.label, whileHover: { y: -3 }, whileTap: { scale: 0.95 }, className: "flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:border-neutral-950 hover:bg-neutral-950 hover:text-white" },
                            react_1["default"].createElement(Icon, { size: 18, strokeWidth: 1.8 })));
                    }),
                    react_1["default"].createElement(framer_motion_1.motion.a, { href: "mailto:hello@oduyemi.dev", whileHover: { x: 3 }, className: "ml-2 hidden items-center gap-2 text-sm font-semibold text-neutral-900 transition-colors hover:text-neutral-500 md:inline-flex" },
                        "Let's talk",
                        react_1["default"].createElement(lucide_react_1.ArrowUpRight, { size: 16 })))),
            react_1["default"].createElement("div", { className: "mt-9 flex flex-col gap-3 border-t border-neutral-100 pt-6 sm:flex-row sm:items-center sm:justify-between" },
                react_1["default"].createElement("p", { className: "text-xs text-neutral-400" },
                    "\u00A9 ",
                    new Date().getFullYear(),
                    " Oduyemi. All rights reserved."),
                react_1["default"].createElement("button", { type: "button", onClick: function () {
                        return window.scrollTo({
                            top: 0,
                            behavior: "smooth"
                        });
                    }, className: "w-fit text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-950" }, "Back to top \u2191")))));
};
