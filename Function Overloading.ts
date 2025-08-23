// same name but performs differently based on parameter types

function add(a: number, b: number): number;
function add(a: number, b: number , c ?: number): number 

function add(a: number, b: number , c ?: number): number {
  return !c ? a + b : a + b + c;
}


console.log(add(1,2 ,3))


// overload signatures
function display(name: string): void;
function display(value: number , value1 ?:number): void;

// single implementation
function display(param: string | number , b ?: number) : void {
  if (typeof param === "string" && b === undefined) {
    console.log("string version: " + param);
  } else {
    console.log("number version: " + param);
  }
}

// usage
display("Amrit"); // string version: Amrit
display(1);       // number version: 1