const water = (Number(prompt("Enter water usage"))) ;

const indigent = Boolean(prompt("Are you indigent"));

const amount = water/1000;

const cost = 0;

const first = 15.73*6;

const second = 22.38*(10.5-6);

const third = 31.77*(35-10.5);

if ((water/1000)<=6) {
    if(indigent){
        cost=0;
        console.log(cost);
    }
    else{
        cost = amount*15.73;
        console.log(cost);
    } 
} else if ((water/1000)>6 && (water/1000)<=10.5) {
    if (indigent){
        cost= 0;
        console.log(cost);
    }
    else {
        cost = first + (amount-6)*22.38; 
        console.log(cost);
    }  
} else if ((water/1000>10.5) && (water/1000)<=35){
    if (indigent){
        cost = (amount-10.5)*31.77;
        console.log(cost);
    }
    else {
        cost = first + second + (amount-10.5)*31.77;
        console.log(cost);
    } 
} else {
    if (indigent){
        cost = third + (amount-35)*69.76;
        console.log(cost);
    }
    else{
        cost = first + second + third +(amount-35)*69.76;
        console.log(cost);
    }
}