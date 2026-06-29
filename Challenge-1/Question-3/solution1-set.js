function removeDuplicates(arr) {
    return [...new Set(arr)];
}

// Example
const input = [1, 2, 3, 6, 4, 3, 7, 4, 2, 6, 8, 2, 5, 9, 0, 1];

console.log("Input :", input);
console.log("Output:", removeDuplicates(input));