// Interfaces And Type Aliases
//Interface : A structure that defines the shape of an object

interface User{
  name : string,
  email : string ,
  password : string,
  gender ?: string | undefined //optional
}


function createUser(obj: User): void { //obj is a object as a parameter and has User type
  // Function implementation
}

let user = {
  name: "John Doe",
  email: "john.doe@example.com",
  password: "securepassword",
  age : 12
};

createUser(
  {
    name: "John Doe",
    email: "john.doe@example.com",
    password: "securepassword",
  }
);

/* createUser(user)//works fine becoz 
-when you assign the object to a variable first, TypeScript does not perform the same strict excess property check. 
-It only checks that user has at least the required properties of User. Extra properties (age) are ignored.
*/





/* Extending Interfaces */
interface admin extends User{
  admin:boolean;
}

function fn1(obj:admin){
  
}

interface Abcd {
  prop1 : String
}

interface Abcd {
  prop2 : String
}

function fn2(obj: Abcd) {//Abcd inherits both prop1 and prop2
  // Function implementation
}


/* ****** Implementing interfaces in classes */

class UserClass implements User {


  constructor(public name: string, public  email: string, public password: string,  public  gender?: string) {
    this.name = name;
    this.email = email;
    this.password = password;
    this.gender = gender;
  }
}

let userInstance = new UserClass("John Doe", "john.doe@example.com", "securepassword");
console.log(userInstance.gender);

/* Type Aliases */
type Value = string | number | boolean
type wat = number;
let a:wat ;

function fn3(args: Value) {
  // Function implementation
}

// fn3(null)//error



/* Union Types */

let union : number | string; // union -> |

type dog={
  walk : string,
  bark : string
}

type animal= dog & { // intersection -> &
  age: number,
  run(args :number) : void
};

function germanShephard(args:animal){
  
}

// key difference between interfaces and type aliases
/* not allowed
type ew = string
type ew = boolean
*/