 //* Notes: Ts Data types: Array and Object 

 //! Explore Non Primitive Data Types: Array and object

 let bazarList: string[] = ["apple", "banana", "orange"];
 // bazarList.push(true) // Error: string e boolean dewa jabe ne
 // bazarList.push(123) // Error: String e Number dewa jabe na

 let mixedArray : (string | number)[] = ["apple", 123, "banana", 456];
 mixedArray.push(25)
 mixedArray.push("grape")

 //! Explore Non Primitive special Data Types: Tuple

 // let coordinates: [number, number] = [40, 30, 20]; // Error: 2 tar besi hoite parbe na and vul hoise dekay disse.
 let destination: [string, string, number] = ["Dhaka", "Chattogram", 100];
 let couple: [string, string] = ["Husband", "Wife"]; 
 let nameandRoll: [string, number] = ["Fijer", 1];