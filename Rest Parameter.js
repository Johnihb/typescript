// ... is both rest and spread but works differently based on context
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
function fn() {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args[_i] = arguments[_i];
    }
    console.log(args);
}
fn(1, 2, 3, 4, 5, 5, 6, 6, 6, 77, 8, 8, 89, 90);
function fn2() {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args[_i] = arguments[_i];
    }
    console.log(args);
}
fn2("a", "b", "c");
var arr = [1, 2, 3, 4, 5, 5, 6, 6, 6, 77, 8, 8, 89, 90];
var arr2 = __spreadArray([], arr, true); // spread syntax
