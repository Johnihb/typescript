function classLogger(constructor: Function) {
  console.log("Class created:", constructor?.name);
}
// function fn(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
function fn(target: any, key: any) {
  console.log("Method decorated:", key);
}

@classLogger// decorator
class Custom{
  @fn// decorator
    public value1: number;
    public value2: number;
  constructor( value1: number,  value2: number)  {
    this.value1 = value1;
    this.value2 = value2;
  }

}
let c1 = new Custom(10, 20);
