"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var navigation_1 = require("next/navigation");
var Header_1 = require("@/components/navigation/Header");
var Footer_1 = require("@/components/navigation/Footer");
var AUTH_PAGES = [
    "/login",
    "/reset-password",
    "/forgot-password",
];
function SiteLayout(_a) {
    var children = _a.children;
    var pathname = navigation_1.usePathname();
    var isAuthPage = AUTH_PAGES.includes(pathname);
    var isHomePage = pathname === "/";
    var hideFooter = isAuthPage || isHomePage;
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        !isAuthPage && react_1["default"].createElement(Header_1.Header, null),
        react_1["default"].createElement("main", null, children),
        !hideFooter && react_1["default"].createElement(Footer_1.Footer, null)));
}
exports["default"] = SiteLayout;
