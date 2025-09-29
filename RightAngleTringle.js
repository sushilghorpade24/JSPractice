//RIght Angle Tringle
let a=5;
console.log("=========Right Angle Tringle==========")
for(let i=1;i<=a;i++){
    let row="";
    for(let j=1;j<=i;j++){
         row+="* ";
    }
    console.log(row);
}

//Invert Right angle tringle
console.log("=========Inverted Right Angle Tringle==========")
let b=5;
for(let i=b;i>=1;i--){
    let row="";
    for(let j=1;j<=i;j++){
         row+="* ";
    }
    console.log(row);
}
