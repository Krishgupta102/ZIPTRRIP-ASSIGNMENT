function reverseString(str) {
    if (str === "") {
        return "";
    }

    return reverseString(str.substr(1)) + str.charAt(0);
}

// Example
const input = "Bhaskara";
console.log("Input :", input);
console.log("Output:", reverseString(input));