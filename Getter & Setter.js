"use strict";
// getter and setter are a methods but acts as a property used to get and set values
Object.defineProperty(exports, "__esModule", { value: true });
class Human {
    _name;
    age;
    gender;
    constructor(_name, age, gender) {
        this._name = _name;
        this.age = age;
        this.gender = gender;
    }
    //  getter - use get keyword
    get name() {
        return this._name;
    }
    // setter - use set keyword
    set name(value) {
        console.log("set name called with value", value);
        this._name = value;
    }
}
let person = new Human("Ram", 25);
person.name = "Shyam";
console.log(person.name);
//# sourceMappingURL=Getter%20&%20Setter.js.map