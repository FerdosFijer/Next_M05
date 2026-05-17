//! function.ts name e file ta ache

//* Funcction are 2 types of arrow functiona and normal function
//* Function object k use korle Method
//* Function loop a use korle call back function use kori

//! Explore normal Function
function addNormal (num1: number, num2: number) : number {
    return num1 + num2;
}
// addNormal (2, "3"); // atay string and num use korte parbo na aksonge

//! Explore Arrow Function
const addArrow = (num1: number, num2: number) : number => {
    return num1 + num2;
}
addArrow(2, 3); 

//! Object er modde function define korbo or method: 
const poorUser = {
    name: "mezba",
    balance: 0,
    addBalance(value: number){
        const totalBalance = this.balance + value;
        return totalBalance;
    },
};
//tarpor amra add balance ta use korbo jevabe:
console.log(poorUser.addBalance(1000));


//! call back function using array (function in loop)

const arr: number[] = [1,4,6]

const sqrArray = arr.map((elem: number): number => elem * elem);