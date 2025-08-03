// reverse a string with function : 
function reversstr(word)
{
    //convert a string to character :
    let revers='';

    for(let i =word.length-1;i >= 0;i--){
        revers+=word[i];
    }
    return revers;
}
//output :
console.log(reversstr("kiana"));