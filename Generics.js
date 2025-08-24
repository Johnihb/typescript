"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/* ******** Generics Function ****** */
function logger(arg) {
    console.log(arg);
}
/*
logger<string>("Hello, world!");
logger<number>(42);
logger<{ message: string }>({ message: "Hello, world!" });
 */
logger("Hello, world!");
logger(42);
logger({ message: "Hello, world!" });
function fn(human) {
    console.log(human.color);
    console.log(human.hasLegs);
    console.log(human.value);
}
fn({
    color: 'red',
    hasLegs: true,
    value: 'Human'
});
/*  ***** Generic Class **** */
class BootleMaker {
    content;
    constructor(content) {
        this.content = content;
    }
    /**
     * Returns the content of the bottle. The type of the returned value is the same
     * as the type of the content passed to the constructor.
     */
    createBottle() {
        return this.content;
    }
}
const bottleMaker = new BootleMaker('Water');
const bottleQuantity = new BootleMaker(5);
console.log(bottleMaker.createBottle());
console.log(bottleQuantity.createBottle());
/* ***drawbacks */
function fn2(arg1, arg2) {
    return arg1;
    /* both will not work
    return "hry"
    return 123
    
    return "hey" as T
    return <T>"hey"
    */
}
fn2('Hello', 'World');
fn2(1, 2);
//# sourceMappingURL=Generics.js.map