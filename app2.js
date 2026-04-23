
// const input = process.argv;

// const command = input[2];
// console.log ('User input:', input);
// if (command && command.startsWith('add')) {
//     console.log('User input: add words');

// } 
// else if (command && command.startsWith('sub')) {
//     console.log('User input: subtract words');
// }
// else {
//     console.log('Please enter a valid command (add or sub).');
// }
// Process.stdin.on('data',function (data) {
//     console.log(data.tostring());
//     process.exit();

// })


process.stdin.on('data', function (data) {
        const input = data.toString().();
        

    if (input.startsWith('add')) {
        
        const num1 = input;   
        const num2 = input;
        console.log(num1 + num2);
    }
    
    if (input.startsWith('sub')) {
        num1 - num2
         console.log(Result: ${num1 - num2});
    }
})