"use strict";
// html is used in index.html
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Dom accessing");
let heading = document.querySelector("h1"); // value will be definitely not null
let paragraph = document.querySelector("p");
console.log(heading?.textContent);
console.log(paragraph?.textContent);
let a = document.querySelector(".ancher"); // type casting
console.log(a?.href);
console.log(a.classList);
//# sourceMappingURL=DOM%20Handling%20and%20Casting%20.js.map