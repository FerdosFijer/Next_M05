//! Here ? : ternary operator : decision making
//! Here ?? : nullish coalescing operator : null / undefined
//! Here ?. optional chaining

//* Without Ternary operator and using if else
const biyerJonnoEligible1 = (age: number) => {
    if (age >= 21) {
        // console.log("You are eligible");
    } else {
        // console.log("You are not eligible");
    }
};
biyerJonnoEligible1(21);

//* Ternary operator use

const biyerJonnoEligible = (age: number) => {
    const result = age >= 21 ? "You are eligible" : "You are not eligible !";
    // console.log(result);
};
biyerJonnoEligible(21);

//* ?? : nullish coalescing operator

const webUserTheme = undefined;
const defaultSelectedTheme = webUserTheme ?? "Light theme" //if null or undefined thake tkn no theme selected tkn default vabe light theme select hobe
// console.log(defaultSelectedTheme);

//* optional chaining

const user: {
    address:{
        city: string;
        town: string;
        postalCode?: string;
    };
}= {
    address:{
        city: "Dhaka",
        town: "Mirpur",
    },
};
const postalCode = user?.address?.postalCode;
console.log(postalCode);
