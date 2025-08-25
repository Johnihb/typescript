// quick fix : tsc Symbol.ts --target ES2015
/* permanent fix : {
  "compilerOptions": {
    "target": "es2015",          // <-- set output JS version
    "lib": ["es2015", "dom"]     // <-- add ES2015 built-ins like Symbol
  }
}
  */


let sym = Symbol("description");
let sym2 = Symbol("description");
console.log(sym === sym2);

const obj = {
  id : 12,
  name : "John Doe"
};

console.log(obj.id);