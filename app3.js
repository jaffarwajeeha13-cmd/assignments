
process.stdin.on("data", function (data) {  
  let input = data.toString().trim();
  if (input.startsWith("add")) {
    let parts = input.split(" ");
    if (parts.length < 3) {
      console.log("Usage: add <num1> <num2>");
      return;
    }
    let a = Number(parts[1]);
    let b = Number(parts[2]);
    if (isNaN(a) || isNaN(b)) {
      console.log("Error: Please provide valid numbers.");
    } else {
      console.log("Sum =", a + b);
    }
  } else if (input === "exit") {
    process.exit();
  }
});
console.log("Calculator ready. Type 'add 5 10' or 'exit' to quit.");