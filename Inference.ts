// inference :
// TypeScript is smart enough to guess the type automatically based on the value you assign.
// You don’t have to explicitly write the type.
let num=123;


// Annotation :
// You explicitly tell TypeScript the type of a variable.
// Useful when TS can’t infer properly, or when you want clarity.
let a:number;
let b:number | string | boolean;
b=123;
b='hey'
b=true