function reverseString(str) {
    return str.split("").reverse().join("");
}

// Example
const input = "Bhaskara";
console.log("Input :", input);
console.log("Output:", reverseString(input));