// don't use let , const inside class because it creates a new variable in the local scope not a property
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
var Device = /** @class */ (function () {
    function Device() {
        this.name = "lg";
        this.price = 1000;
        this.category = "digital";
    }
    return Device;
}());
var d1 = new Device();
var d2 = new Device();
/*

default method
class bottle{
  public name : String;
  public price : number;
  public color : string;

  constructor(
     name :String ,
     price:number = 0 ,
     color:string = "transprarent"
  ){
    this.name = name;
    this.price = price;
    this.color = color;
    console.log(`water bottlename is ${this.name} and price is ${this.price} and color is ${this.color}`);
  }
}
*/
// ************************ shorthand method ****************
var bottle = /** @class */ (function () {
    function bottle(name, price, color) {
        if (price === void 0) { price = 0; }
        if (color === void 0) { color = "transprarent"; }
        this.name = name;
        this.price = price;
        this.color = color;
        this.name = name;
        this.price = price;
        this.color = color;
        console.log("water bottlename is ".concat(this.name, " and price is ").concat(this.price, " and color is ").concat(this.color));
    }
    return bottle;
}());
var demand = new bottle("You Suck", undefined, "pink");
var demand2 = new bottle("Wat 😮", 2000);
demand.name = "You really suck";
console.log(demand.name);
// this - used to call the self class/variable/object method , reference itself in which it was called
var Human = /** @class */ (function () {
    function Human() {
        this.name = "john doe";
    }
    Human.prototype.changeName = function () {
        this.name = "Mr. " + this.name;
        console.log("greetings " + this.name);
    };
    return Human;
}());
var ram = new Human();
ram.changeName();
// *********************** Access Modifiers using Inheritance ***********************
var Idiot = /** @class */ (function () {
    function Idiot(name, age) {
        this.name = name;
        this.age = age;
        console.log("Idiot's name is " + this.name);
    }
    Idiot.prototype.changeName = function (newName) {
        this.name = newName;
        console.log("Idiot's new name is " + this.name);
    };
    return Idiot;
}());
var Fool = /** @class */ (function (_super) {
    __extends(Fool, _super);
    function Fool() {
        var _this = _super.call(this, "You Fool", 30) || this;
        console.log("You are really a fool of", _this.age + " years old"); //to use paarent class property we also use this but for method we use super.
        return _this;
    }
    return Fool;
}(Idiot));
var You = new Idiot("You", 25);
You.changeName("Again You");
// You.name = "You Again";
new Fool();
// readonly = only lets you read the value
var huh = /** @class */ (function () {
    function huh(name) {
        this.name = name;
        console.log("eww wat a name say it again " + this.name + " eww ewww ewww !!");
    }
    return huh;
}());
var huhInstance = new huh("simp");
