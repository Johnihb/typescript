let a : any = "hello";

// (a as string);
// (<number>a).

let b = Number('12');
typeof b; // number

let c:undefined | null  | string | number;
c= 12
c!; // guranteed not null and undefined
console.log(c)