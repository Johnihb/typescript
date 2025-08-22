// getter and setter are a methods but acts as a property used to get and set values
var Human = /** @class */ (function () {
    function Human(_name, age, gender) {
        this._name = _name;
        this.age = age;
        this.gender = gender;
    }
    Object.defineProperty(Human.prototype, "name", {
        //  getter - use get keyword
        get: function () {
            return this._name;
        },
        // setter - use set keyword
        set: function (value) {
            console.log("set name called with value", value);
            this._name = value;
        },
        enumerable: false,
        configurable: true
    });
    return Human;
}());
var person = new Human("Ram", 25);
person.name = "Shyam";
console.log(person.name);
