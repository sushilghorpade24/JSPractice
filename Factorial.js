// var num=5;
// var result=1;

// for(let i=1;i<=num;i++){
//     result*=i;
// }
// console.log(result)

function findFacto(num){
    var result=1;
    for(let i=1;i<=num;i++){
        result*=i;
    }
    return result;
    
}
console.log(findFacto(5))