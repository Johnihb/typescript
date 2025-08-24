// html is used in index.html

console.log("Dom accessing");

let heading = document.querySelector("h1")!;// value will be definitely not null
let paragraph = document.querySelector("p")! 
console.log(heading?.textContent);
console.log(paragraph?.textContent);

let a = document.querySelector(".ancher")! as HTMLAnchorElement;// type casting
console.log(a?.href);
console.log(a.classList);