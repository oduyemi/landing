"use client";
"use strict";
exports.__esModule = true;
exports.Reveal = void 0;
var framer_motion_1 = require("framer-motion");
function Reveal(_a) {
    var children = _a.children, _b = _a.className, className = _b === void 0 ? "" : _b, _c = _a.delay, delay = _c === void 0 ? 0 : _c;
    var reduceMotion = framer_motion_1.useReducedMotion();
    return (React.createElement(framer_motion_1.motion.div, { className: className, initial: reduceMotion ? false : { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: {
            duration: reduceMotion ? 0 : 0.65,
            delay: reduceMotion ? 0 : delay,
            ease: [0.22, 1, 0.36, 1]
        } }, children));
}
exports.Reveal = Reveal;
