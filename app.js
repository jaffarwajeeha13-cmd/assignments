
const command = process.argv[2];
const value = process.argv[3];
const todoList = ['Learn Node', 'Go to the gym'];

if (command === 'add') {
    if (value) {
        todoList.push(value);
        console.log(`Added: "${value}"`);
        console.log('Updated List:', todoList);
    } else {
        console.log('Error: Please provide a task to add.');
    }
} else if (command === 'list') {
    console.log('--- Your Todo List ---');
    todoList.forEach((item, index) => {
        console.log(`${index}: ${item}`);
    });
} else if (command === 'delete') {
    if (value !== undefined) {
        const index = Number(value);
        if (index >= 0 && index < todoList.length) {
            const removed = todoList.splice(index, 1);
            console.log(`Deleted: "${removed}"`);
            console.log('Updated List:', todoList);
        } else {
            console.log('Error: Invalid index.');
        }
    } else {
        console.log('Error: Please provide the index to delete.');
    }

} else {
    console.log('Command not recognized. Try: add, list, or delete.');
}
