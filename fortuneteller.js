let mname = prompt("Enter your mom's name");

let sname = prompt("Enter your street name");

let color = prompt("Enter your color");

let age = Number(prompt("Enter your age"));

let num = Number(prompt("Enter a number"));

let bname = mname + ' ' + sname;

let marriage = age + num;

let children = age%num; 

let hair = Math.round(age/num);

let sentence = 'In ${num} years you are going to meet your best friend named ${bname}. \nYou will get married in ${marriage} years and have ${children}. \nIn ${hair} years you are going to dye your hair ${color}.'

console.log(sentence);
