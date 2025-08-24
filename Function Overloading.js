"use strict";
// same name but performs differently based on parameter types
Object.defineProperty(exports, "__esModule", { value: true });
function add(a, b, c) {
    return !c ? a + b : a + b + c;
}
console.log(add(1, 2, 3));
// single implementation
function display(param, b) {
    if (typeof param === "string" && b === undefined) {
        console.log("string version: " + param);
    }
    else {
        console.log("number version: " + param);
    }
}
// usage
display("Amrit"); // string version: Amrit
display(1); // number version: 1
//# sourceMappingURL=Function%20Overloading.js.map