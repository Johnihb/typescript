function test() :Promise<string>{
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Testing...");
      resolve("Test complete");
    }, 1000);
  });
}

test().then(data=>{
  console.log(data);
  test2();
})

function test2(){
  console.log("Testing2...");
}




type result ={
  name :string;
  id :number;
  pass :boolean;
}


function check():Promise<result>{
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({
        name: "John Doe",
        id: 123,
        pass: true
      });
    }, 1000);
  });
}