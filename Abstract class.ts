//  use abstract keyword before class and its method


/* ************Abstract class ************ */
abstract class Human{
  constructor(protected age : number){}
  static breadth:boolean = true;
  abstract bodyFeature(): boolean;
}

class  Male extends Human{
  bodyFeature(): boolean {
    return this.age > 0;
  }
}