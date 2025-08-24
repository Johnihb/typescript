"use strict";
// types guards -> type narrowing (you are not clear and use typeof guards or type of instance guards)
Object.defineProperty(exports, "__esModule", { value: true });
function abcd(arg) {
    if (typeof arg === "string") {
        // Handle string case and shows string related operations
        console.log(arg.toUpperCase());
    }
    else {
        // Handle number case
        console.log(arg.toFixed(2));
    }
}
abcd(12);
abcd("hello");
class hello {
    greet() {
        console.log("Hello!");
    }
}
class bye {
    greet() {
        console.log("Goodbye!");
    }
}
const newbye = new bye();
const newhello = new hello();
function greetAll(greeters) {
    if (greeters instanceof bye) {
        console.log("from bye");
        greeters.greet();
    }
    else {
        console.log("from hello");
        greeters.greet();
    }
}
greetAll([newbye]);
greetAll([newhello]);
//# sourceMappingURL=Type%20Guards.js.map