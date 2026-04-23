// function calc(){
// return 2 + 2;
// }
// const run = function(){
//     return  3*6;
// }
// console.log(calc());
// console.log(run()); 



// const add =()=>{
//     return 5 + 10;
// }
// console.log(add());

// const cars={
//     name: "bmw",
//     model: "x5",
//     year: 2026,
//     feature :function(){   
//         console.log("Car Name:", this.name);     
//     }
// }
// console.log(cars.feature());     

// const cars={
//     name: "bmw",
//     model: "x5",
//     year: 2026,
//     feature :()=>{   
//         console.log("Car Name:", this.name);     
//     }
// }

// function sum (a, b){
//     return a + b;
// }
// const  sum1=(a, b)=> a**b;


// (function() {

//   [1, 2, 3, 4, 5].forEach((i) => {
//     setTimeout(() => {
//       console.log(i);
//     }, i * 1000);
//   });
// })();

(function runner(i) {
  if (i > 5) return;
  setTimeout(() => {
    console.log(i);
    
  }, 1000);
  runner(i + 1);
})(1); 