function printRow(num) {
    if (num === 0) return "";
    return num + printRow(num - 1);
}

function printPattern(n, current = 1) {
    if (current > n) return;

    console.log(printRow(current));
    printPattern(n, current + 1);
}

printPattern(5);