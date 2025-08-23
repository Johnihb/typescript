// types guards -> type narrowing (you are not clear and use typeof guards or type of instance guards)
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
var hello = /** @class */ (function () {
    function hello() {
    }
    hello.prototype.greet = function () {
        console.log("Hello!");
    };
    return hello;
}());
var bye = /** @class */ (function () {
    function bye() {
    }
    bye.prototype.greet = function () {
        console.log("Goodbye!");
    };
    return bye;
}());
var newbye = new bye();
var newhello = new hello();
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
