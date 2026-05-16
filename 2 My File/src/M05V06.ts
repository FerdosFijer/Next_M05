//! in.ts name e file ta ache

//* Non Primitive or reference type: Object 

const user : {
    organization: "Programming Hero";
    readonly organization2: string; // readonly k access modifier bole
    firstName: string;
    middleName?: string; // But question mark disi middleName ta optional hoise
    lastName: string;
    isMarried: boolean;
} = {
    organization: 'Programming Hero',
    organization2: 'Next Level Web Development',
    firstName: 'Ferdos',
    // middleName: 'Alom',
    lastName: 'Fijer',
    isMarried: false,
}  

user.firstName = "Ferdosssss";
// console.log(user); 
//* ekhn name change hoye gese dekhabe 

//* organization: kokono change hobe na tai value and type are same and called literal type
//* type define korle oviously required hobe example: middleName 2 jaygay use hoitei hobe if not optional
//* But question mark disi middleName e tai optional hoye gese 
//* user. dile kon kon property and method ta dekay dibe
//* readonly k access modifier bole