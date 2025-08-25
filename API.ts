type api ={
  status: string;
  method : string;
}


async function result():Promise<api>{
  const res = await fetch('https://dummyjson.com/test')
  const data = await res.json();
  return data;
}

result().then((data : api) => {// for strict typechecking
  console.log(data);
});