"use strict";
exports.__esModule = true;
var Contact_1 = require("@/components/about/Contact");
var Hero_1 = require("@/components/about/Hero");
var Personality_1 = require("@/components/about/Personality");
var AboutMe_1 = require("@/components/home/AboutMe");
function About() {
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: "mt-[-3%]" },
            React.createElement(Hero_1.AboutHero, null)),
        React.createElement("div", null,
            React.createElement(Contact_1.AboutContact, null)),
        React.createElement("div", null,
            React.createElement(AboutMe_1.AboutMe, null)),
        React.createElement("div", null,
            React.createElement(Personality_1.Personality, null))));
}
exports["default"] = About;
