//  use ()=> return_Type for a function type
function areYouGay() : void{
  console.log("Yes , You are gay ! Yeah you reading");
}

/* ************Function Types ************ */ 

function straight(): void {
  console.log("I am straight but not you !");
}

function gender(
  preferencee:() => void
  , name :string  ) :void{
    preferencee();
}

gender (()=>console.log("You are a crack head")  , "lessy")
gender(areYouGay , "reader")



/* **************Example ************* */

function fn(cb:(value : string)=>void , name: string) :void{
  cb(name);
}

const greeting = (name : string):void=>{
  console.log("Greetings " + name);
}

fn(greeting , "reader");


function fn2(value1:string = "fn2" ,value2?:number ):void{
  console.log("Hello from " + value1 + " with age " + (value2 ? value2 : "rather not tell"));
}

fn2();