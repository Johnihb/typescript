//  use abstract keyword before class and its method
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
/* ************Abstract class ************ */
var Human = /** @class */ (function () {
    function Human(age) {
        this.age = age;
    }
    Human.breadth = true;
    return Human;
}());
var Male = /** @class */ (function (_super) {
    __extends(Male, _super);
    function Male() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Male.prototype.bodyFeature = function () {
        return this.age > 0;
    };
    return Male;
}(Human));
