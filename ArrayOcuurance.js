var arr=[10,20,30,40,10,20,30,40];
var newArr={};

arr.forEach(num=>{
    newArr[num]=(newArr[num]  ||0)+1
})
console.log("by Using For Each Loop",newArr);


// secound way to using reducce method

var count=arr.reduce((acc,num)=>{
    acc[num]=(acc[num]||0)+1;
    return acc;
},{});

console.log("By Using reduce method",count);