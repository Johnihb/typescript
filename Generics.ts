/* ******** Generics Function ****** */
function logger<T>(arg: T): void {// you can write any type ... people consider the template function like in  c++
  console.log(arg);
}

/*
logger<string>("Hello, world!");
logger<number>(42);
logger<{ message: string }>({ message: "Hello, world!" });
 */

logger("Hello, world!");
logger(42);
logger({ message: "Hello, world!" });



/* *** Generic Interface **** */
interface Human<T> {
  color : string,
  hasLegs : boolean,
  value: T;
}

function fn(human : Human<string>){
  console.log(human.color);
  console.log(human.hasLegs);
  console.log(human.value);
}

fn({
  color: 'red',
  hasLegs: true,
  value: 'Human'
})


/*  ***** Generic Class **** */

class BootleMaker <T>{
  constructor(public content: T) {}

  /**
   * Returns the content of the bottle. The type of the returned value is the same
   * as the type of the content passed to the constructor.
   */
  createBottle(): T {
    return this.content;
  }
}

const bottleMaker = new BootleMaker<string>('Water');
const bottleQuantity = new BootleMaker(5);

console.log(bottleMaker.createBottle());
console.log(bottleQuantity.createBottle());



/* ***drawbacks */
function fn2<T>(arg1:T , arg2:T) :T { 
  return arg1;
  /* both will not work
  return "hry"
  return 123
  
  return "hey" as T
  return <T>"hey"
  */
  }

fn2('Hello', 'World');
fn2(1, 2);