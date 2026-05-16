//* Notes: JS Data Types: string, number, boolean, null, undefined
//* Notes: Ts Data types: never, unknown , void and Js data types

//! Explore Primitive Data Types:

let userName: string = "Fijer123";
userName = "Fijr564";

// userName. dile sob srting method dekhay

let userId: number = 123;
// userId = '123'  // Error: Type 'string' is not assignable to type 'number'.vul hoise dekay disse.
let userAge = 25; //:number type na likleo hobe karon TypeScript type inference kore.

// userId. dile sob number method dekhay

let isAdmin = false //:boolean type na likleo hobe karon TypeScript type inference kore.
isAdmin = true;


let x = undefined; //Here x diye any value dewa jabe 
let y: undefined = undefined; //Here y diye only undefined value dewa jabe 