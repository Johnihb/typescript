// ... is both rest and spread but works differently based on context

function fn(...args:number[]){ // function parameters rest
  console.log(args);
}
 
fn(1,2,3,4,5,5,6,6,6,77,8,8,89,90)

function fn2(...args:string[]){
  console.log(args);
}

fn2("a","b","c")


const arr : number[] = [1,2,3,4,5,5,6,6,6,77,8,8,89,90]
const arr2 = [...arr]; // spread syntax