//find most count a number in array with function :
function mostRepeat(array){
    //save every number in a empty variable :
    const temp={};
    let maxCount=0;
    let mostReapeted;
    //count most repeat numbers :
    for(let number of array){
        temp[number]=(temp[number] || 0) +1;
        if(temp[number] > maxCount){
            maxCount=temp[number];
            mostReapeted=number;
        }
    }
    return mostReapeted;
}
//output :
let arr=[17,11,17,2,35,17,35];
console.log("most reapeted number is : ", mostRepeat(arr));
