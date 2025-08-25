type User = {
  [key:string]:number|string
};

let userData: User = {
  mobile: 98123123,
  id: 12345,
  marks: 40,
  age: 25,
  toll_no: 1234567890,
  name: "John Doe"
}



type crackhead = {
  readonly name : string ,// compulsory
  fool :boolean,// compulsory
  actsWeird : boolean,// compulsory
  [key:string] : string|boolean //rest flexible
}

let john:crackhead={
  name: "John",
  fool: true,
  actsWeird: false,
  favoriteColor: "blue"
}

john.name="Doe" // error because readonly