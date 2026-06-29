function reverseString(str) {
    return str
        .split("")
        .reduce((reversed, char) => char + reversed, "");
}

// Example
const input = "Bhaskara";
console.log("Input :", input);
console.log("Output:", reverseString(input));