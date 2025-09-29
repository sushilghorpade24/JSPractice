console.log("=========Diamond==========")
let n = 5;
for (let i = 1; i <= n; i++) {
    let row = " ";
    // Secounf for adding spaces
    for (let j = 1; j <= n - i; j++) {
        row += " ";
    }
    //third for print Star
    for (let k = 1; k <= 2 * i - 1; k++) {
        row += "*";
    }
    console.log(row);
}

for (let i = n; i >= 1; i--) {
    let row = " ";
    // Secounf for adding spaces
    for (let j = 1; j <= n - i; j++) {
        row += " ";
    }
    //third for print Star
    for (let k = 1; k <= 2 * i - 1; k++) {
        row += "*";
    }
    console.log(row);
}



