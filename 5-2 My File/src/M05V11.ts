//! Union and Intersection

//! Union

type UserRole = "admin" | "user" | "guest"

const getDashboard = (role: UserRole) => {
    if (role === "admin") {
        return "Admin Dashboard";
    } else if (role === "user") {
        return "User dashboard";
    } else {
        return "guest dashboard"
    }
};
console.log(getDashboard('user'));
 
//! Intersection

type Employee = {
    id: string;
    name: string;
    phoneNo: string;
};
type Manager = {
    designation: string;
    teamSize: number;
};
type EmployeeManager = Employee & Manager

const ChowdhuryShaheb : EmployeeManager ={
    id: '123',
    name: 'Chowdhury Shaheb',
    phoneNo: '01706304186',
    designation: '',
    teamSize: 10,
}