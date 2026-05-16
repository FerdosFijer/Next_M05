//! nullable types, Unknown types, never types

//* nullable types
const getUser = (input: string | null) =>{
    if(input){
        // console.log(`From DB: ${input}`);
    } else {
        // console.log("From DB: All User");
    }
};
getUser(null);
getUser("Fijer");

//* Unknown types
const discountCalculator = (input: unknown) =>{
    if (typeof input === "number"){
        const discountedPrice = input * 0.1;
        console.log(discountedPrice);
    } else if (typeof input === "string"){
        const [splittedInput] = input.split(" ");
        const discountPrice2 = Number(splittedInput) * 0.1;
        console.log(discountPrice2 );
    } else {
        console.log("wrong Input");
    }
};

discountCalculator(100);
discountCalculator ("100 TK");
discountCalculator(null);

//* void or never tpes

const throwError = (msg: string) : never =>{
    throw new Error (msg)
}

throwError('Error...')