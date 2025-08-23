var Library = /** @class */ (function () {
    function Library() {
    }
    Library.version = function () {
        return "1.0.0";
    };
    Library.greet = "Hello, welcome to the library!";
    return Library;
}());
console.log(Library.version());
Library.greet;
