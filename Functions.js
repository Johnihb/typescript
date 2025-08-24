"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//  use ()=> return_Type for a function type
function areYouGay() {
    console.log("Yes , You are gay ! Yeah you reading");
}
/* ************Function Types ************ */
function straight() {
    console.log("I am straight but not you !");
}
function gender(preferencee, name) {
    preferencee();
}
gender(() => console.log("You are a crack head"), "lessy");
gender(areYouGay, "reader");
/* **************Example ************* */
function fn(cb, name) {
    cb(name);
}
const greeting = (name) => {
    console.log("Greetings " + name);
};
fn(greeting, "reader");
function fn2(value1 = "fn2", value2) {
    console.log("Hello from " + value1 + " with age " + (value2 ? value2 : "rather not tell"));
}
fn2();
//# sourceMappingURL=Functions.js.map