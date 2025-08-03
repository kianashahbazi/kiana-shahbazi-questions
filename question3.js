// recognize prime number with function :
function prime(number){
    //numbers less than 2:
    if(number < 2)
        return false;
    
    //main part :
    for(let i =2;i<=Math.sqrt(number);
        i++
    ){
        if(number%i===0)
        {
           return false;
        }
    }
    //number is prime :
    return true;
}
//output :
console.log(prime(45));