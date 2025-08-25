type person = {
  name: string;
  age: number;
  gender?: string | undefined;
};

let person1 : person ={
  name: "John Doe",
  age: 30,
  gender: "male"
}

type personKeys = keyof person; // "name" | "age" | "gender"

let personKey2 : personKeys;
personKey2 = "name"; // valid
personKey2 = "age"; // valid
personKey2 = "gender"; // valid
// personKey2 = "john doe"; // invalid


console.log(personKey2);


let personX: keyof typeof person1 = "name";
let personY: keyof person = "name";