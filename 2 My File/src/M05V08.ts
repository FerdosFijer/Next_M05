//! Spread and Rest

//* Spread operator (ak jayga theke niye choray dewa )

//* Example: 01
const friends = ["Rahim", "Karim"]
const schoolFriends = ["pintu", "cintu", "bulbul"]
const collegeFriends = ["Mr. Smart", "Mr very smart"]

// friends.push(schoolFriends) // amra sprade operator use korbo nahoel akta array er vitor r akta array hoye jabe

friends.push(...schoolFriends)
friends.push(...collegeFriends)
// console.log(friends);

//* Example: 02
const user = { name: "Fijer", phoneNo: "01706304186" };
const otherInfo = { hobby: 'outing', favColor: 'Black' };
const userInfo2 = { ...user, ...otherInfo }
// console.log(userInfo2);

//* Rest operator ( different jayga theke niye ak jaygay rakha)
//* Example: 03

/* const sendInvite = (friend1: string, friend2: string, friend3: string) =>{
    console.log(`Sent Invitation to ${friend1}`);
    console.log(`Sent Invitation to ${friend2}`);
    console.log(`Sent Invitation to ${friend3}`);
}
sendInvite('pintu', 'cintu', 'bulbul') */

//* instead of last 5 line code amra rest operator use korbo
const sentInvite = (...friends: string[]) => {
    friends.forEach((friends: string) =>
        console.log(`send invitation to ${friends}`)
    );
};
sentInvite('pintu', 'cintu', 'bulbul', 'chulbul')