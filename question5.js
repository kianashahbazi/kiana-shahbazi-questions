//sort words in sentence with function :
function sortSentence(sentence){
     //convert a array to single word :
    const word=sentence.split(' ');
    word.sort();
    //join words toghether :
    const joiningWord = word.join(' ');
    return joiningWord; 
}
//output :
const content="bike is good for healthy";
console.log(sortSentence(content));