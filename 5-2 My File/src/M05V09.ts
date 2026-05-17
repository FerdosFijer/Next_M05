//! Destructuring

//! object destructuring
const user = {
    id: 123,
    name: {
        firsName: 'Mezbaul',
        middleName: 'Abedin',
        lastName: 'Forhan'
    },
    gender: 'male',
    favouriteColor: 'Black'
};

//* jodi destructuring exists na korto then solution method :
// const myFavouriteColor = user.favouriteColor
// const myMiddleName = user.name.middleName //eita effiective na dot dot dot diye nested loop gulo kora 

//* Destructuring method for object:
const {favouriteColor: myFavouriteColor, name:{middleName: myMiddleName}} = user;
// console.log("1.",myFavouriteColor,"2." ,myMiddleName);

//! array destructuring
const friends =['karim', 'Rahim', 'Mahim']

//* jodi destructuring exists na korto then solution method :
const myBestFriend1 = friends[1]
// console.log(myBestFriend);

//* Destructuring method for Array:
const [A, myBestFriend2, C]= friends;
// const [, , myBestFriend2]= friends; //eivabe uporer line use kora jay
console.log(A, myBestFriend2);
