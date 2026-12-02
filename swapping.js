


let num = String(prompt("Enter number"));
let second = "";
let last = "";

let array1 = num.split("");  

for(let i=0; i<array1.length; i++){
    if (i==1){
        second = array1[i];
        last=array1[array1.length-1];
        array1[array1.length-1]=second;
        array1[1]=last;
    } 
}  
let word = array1.join('');
console.log(num);
console.log(word);