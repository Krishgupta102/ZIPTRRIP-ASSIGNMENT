function reverseString(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}

// Example
const input = "Bhaskara";
console.log("Input :", input);
console.log("Output:", reverseString(input));