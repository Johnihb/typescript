// don't use let , const inside class because it creates a new variable in the local scope not a property

class Device {
  name ="lg";
  price = 1000;
  category = "digital"
}

let d1 =new Device()
let d2 =new Device()

/*

default method
class bottle{
  public name : string;
  public price : number;
  public color : string;

  constructor(
     name :string , 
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



// ************************ shorthand method(parameterized property) ****************
class bottle{
  constructor(
    public name :string , 
    public price:number = 0 , 
    public color:string = "transprarent"
  ){ // public create a local variable with in that class the default value of price is 0
    this.name = name;
    this.price = price;
    this.color = color;
    console.log(`water bottlename is ${this.name} and price is ${this.price} and color is ${this.color}`);
  }
}

let demand = new bottle("You Suck" , undefined ,"pink")
let demand2 = new bottle("Wat 😮" , 2000)

demand.name = "You really suck"
console.log(demand.name);


// this - used to call the self class/variable/object method , reference itself in which it was called


class Human{
  name = "john doe"

  changeName(){
    this.name = "Mr. " + this.name
    console.log("greetings "+this.name);
  }
}

let ram = new Human()
ram.changeName()


// *********************** Access Modifiers using Inheritance ***********************

class Idiot{
  constructor(
    private name:string , 
    protected age:number){
    console.log("Idiot's name is " + this.name);
  }

  changeName(newName: string){
    this.name = newName;
    console.log("Idiot's new name is " + this.name);
  }
}




class Fool extends Idiot{
  constructor(){
    super("You Fool", 30);
    console.log("You are really a fool of" , this.age + " years old");//to use paarent class property we also use this but for method we use super.
  }

}

let You = new Idiot("You", 25);
You.changeName("Again You");
// You.name = "You Again";
new Fool();



// readonly = only lets you read the value
class huh{
  constructor(public readonly name :string){
    console.log("eww wat a name say it again " + this.name + " eww ewww ewww !!");
  }
/*
  changeName(){
    this.name = "gigachat"
  }
*/
}

let huhInstance = new huh("simp");