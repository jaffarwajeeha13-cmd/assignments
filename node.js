// const readline = require('readline');
// const rl = readline.createInterface({ stdin: input, stdout: output});
//     rl.question('What is your name? ', (answer) => {
//     console.log(Hello, ${answer}!);
//     rl.close();
// });

let car1 = {
         name: "Toyota",
         model: "Corolla",
         year: 2020
     };
 let owner1 = {
         name: "John Doe",
         age: 30
     };

function getResult(car, owner){

console.log("Car Information:", !car);
console.log("Owner Information:", !owner);
  if(!car || !owner){
    return{
        message: "Car and owner information is required.",
        car:{},
        owner:{},
    };
  };
}
console.log(getResult());
