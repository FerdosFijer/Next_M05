//! Type Alias in typescript

type User = {
    id: number;
    name: {
        firstName: string;
        lastName: string;
    },
    gender: 'male' | 'female';
    contactNo: string;
    address: {
        division: string;
        city: string;
    };
}

const user1: User = {
    id: 123,
    name: {
        firstName: 'Mr',
        lastName: 'X'
    },
    gender: 'male',
    contactNo: '01706304186',
    address: {
        division: 'Rangpur',
        city: 'Dinajpur'
    },
};
const user2: User = {
    id: 124,
    name: {
        firstName: 'Miss',
        lastName: 'Y'
    },
    gender: 'female',
    contactNo: '01768884467',
    address: {
        division: 'Dhaka',
        city: 'Dhaka'
    },
};


//! For Boliean
type IsAdmin = boolean;
const isAdmin: IsAdmin = true;

//! For String
type Name = string;
const myName: Name = " Ajmin";

//! Type Alias for function
type AddFunc = (num1: number, num2: number) => number;
const add: AddFunc = (num1, num2) => num1 + num2;