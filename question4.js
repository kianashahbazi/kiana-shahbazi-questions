//sum of the main diameter of a square matris with fuction :
function sumMatris(matris){
    const matrisLenght=matris.length;
    let sum = 0;
    //sum of the main diameter :
    for(let i=0;i < matrisLenght;i++){
        sum+=matris[i][i];
    }
    return sum;
}
//output : sum 13 + 25 + 12
const matris=[[13,7,10],[2,25,14],[6,8,12]];
console.log(sumMatris(matris));