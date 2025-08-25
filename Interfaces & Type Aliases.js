// Interfaces And Type Aliases
//Interface : A structure that defines the shape of an object
function createUser(obj) {
    // Function implementation
}
var user = {
    name: "John Doe",
    email: "john.doe@example.com",
    password: "securepassword",
    age: 12
};
createUser({
    name: "John Doe",
    email: "john.doe@example.com",
    password: "securepassword",
});
function fn1(obj) {
}
function fn2(obj) {
    // Function implementation
}
/* ****** Implementing interfaces in classes */
var UserClass = /** @class */ (function () {
    function UserClass(name, email, password, gender) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.gender = gender;
        this.name = name;
        this.email = email;
        this.password = password;
        this.gender = gender;
    }
    return UserClass;
}());
var userInstance = new UserClass("John Doe", "john.doe@example.com", "securepassword");
console.log(userInstance.gender);
var a;
function fn3(args) {
    // Function implementation
}
// fn3(null)//error
/* Union Types */
var union; // union -> |
function germanShephard(args) {
}
// key difference between interfaces and type aliases
/* not allowed
type ew = string
type ew = boolean
*/ 
