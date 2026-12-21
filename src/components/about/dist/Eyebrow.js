"use strict";
exports.__esModule = true;
exports.Eyebrow = void 0;
function Eyebrow(_a) {
    var children = _a.children;
    return (React.createElement("p", { className: "mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-400" },
        React.createElement("span", { className: "h-px w-7 bg-neutral-400" }),
        children));
}
exports.Eyebrow = Eyebrow;
