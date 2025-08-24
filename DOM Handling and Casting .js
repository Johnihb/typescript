// html is used in index.html
console.log("Dom accessing");
var heading = document.querySelector("h1"); // value will be definitely not null
var paragraph = document.querySelector("p");
console.log(heading === null || heading === void 0 ? void 0 : heading.textContent);
console.log(paragraph === null || paragraph === void 0 ? void 0 : paragraph.textContent);
var a = document.querySelector(".ancher"); // type casting
console.log(a === null || a === void 0 ? void 0 : a.href);
console.log(a.classList);
