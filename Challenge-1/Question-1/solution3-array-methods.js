function printPattern(n) {
    for (let i = 1; i <= n; i++) {

        const row = Array.from(
            { length: i },
            (_, index) => i - index
        ).join("");

        console.log(row);
    }
}

printPattern(5);