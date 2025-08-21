"use strict";
/*  *****Basic Types *****
All js code are valid typescript


Primitive Types
  - number - 1 , 2, 3
  - string - "hello"
  - boolean - true , false


Reference Types
  - Array
  - Tuple
  - Enum
  -if any variables uses [],{}.() its reference types else primitive types


  - Any
  - Void
  - Null
  - Undefined

*/
Object.defineProperty(exports, "__esModule", { value: true });
let a = 12; // number
let bool = true; // boolean
let str = "hello"; // string
/*    ******** Array ********** */
let arr1 = []; //empty array
let arr = [1, 2, 3]; //array number
let arr2 = [4, 5, 6]; //number array type defined
/*    ****** Tuple *********** */
let arr3 = ["hello", 5]; //fixed struture first value string and second number
// let arr4:[string , number] = ["hello", true];//throws error
/*  ****** Enum(enumeration) *********** */
var UserRoles;
(function (UserRoles) {
    UserRoles["ADMIN"] = "admin";
    UserRoles["USER"] = "user";
    UserRoles["GUEST"] = "guest";
})(UserRoles || (UserRoles = {}));
UserRoles.ADMIN;
/*    ******* Any , void , null and other ********* */
let num; //fixed to number
num = 12;
let b; //type = any . not recommended becoz just use js nah why ts then
b = 12; //both are valid but ntorecomended due to change in data type
b = "hello";
let c; // like any but type safe and before using use type checking/type narrowing
c = 12; //valid
c = "hello"; //valid
if (typeof c === "string") {
    c.toUpperCase();
}
function fn() {
    console.log("You Reading nah You just field tripping");
}
let e;
let d; //union
d = "hello";
d = null;
let f;
function fn1() {
    while (true) {
        console.log("hello world");
    }
}
fn1();
console.log("hey");
//# sourceMappingURL=basicTypes.js.map