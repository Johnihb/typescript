// getter and setter are a methods but acts as a property used to get and set values

class Human{
  constructor(
    public _name:string,
    public age:number ,
    public gender?:string
  ){}

  //  getter - use get keyword
  get name(){
    return this._name;
  }

  // setter - use set keyword
  set name(value : string){
    console.log("set name called with value", value);
    this._name = value;
  }
}

let person = new Human("Ram", 25 );
person.name = "Shyam";
console.log(person.name)