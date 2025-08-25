// Modern decorator syntax (requires TypeScript 5.0+ and experimentalDecorators: false)
function override(originalMethod: any, context: ClassMethodDecoratorContext) {
  // You can access context.name, context.kind, etc. for metadata
  return function sum(a: number, b: number) {
    return (a + b * 100);
  };
}

class Custom {
  @override
  sum(a: number, b: number) {
    return a + b;
  }
}

let add = new Custom();
console.log(add.sum(1, 2)); // Should output: 201