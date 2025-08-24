"use strict";
//  use abstract keyword before class and its method
Object.defineProperty(exports, "__esModule", { value: true });
/* ************Abstract class ************ */
class Human {
    age;
    constructor(age) {
        this.age = age;
    }
    static breadth = true;
}
class Male extends Human {
    bodyFeature() {
        return this.age > 0;
    }
}
//# sourceMappingURL=Abstract%20class.js.map