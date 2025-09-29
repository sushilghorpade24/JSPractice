console.log("==============Number Diamond==============");

let num=5;

for(let i=1;i<=num;i++){
    let row="";
// space addition for secounf for loop
for(let j=1;j<=num-i;j++){
    row+=" "
}

for(let k=1;k<=i;k++) row+=i+" ";
console.log(row);
}



// let num=5;

for(let i=num;i>=1;i--){
    let row="";
// space addition for secounf for loop
for(let j=1;j<=num-i;j++){
    row+=" "
}

for(let k=1;k<=i;k++) row+=i+" ";
console.log(row);
}