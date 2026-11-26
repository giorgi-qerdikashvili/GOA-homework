let fruits = ["Apple", "Banana", "Orange"];
let vegetables = ["Carrot", "Potato", "Tomato"];
let food = [...fruits, ...vegetables]
console.log(food)
food.unshift('Cucumber')
food.push('Cucumber')
console.log(food)
// 
// 
// 
let numbers = [10, 20, 30, 40, 50]
let copiedNumbers = [...numbers]
copiedNumbers[0] = 100
copiedNumbers[copiedNumbers.length - 1] = 500
numbers.unshift(60)
console.log(copiedNumbers, numbers)
// 
// 
// 
let groupA = ["Nika", "Gio"];
let groupB = ["Ana", "Mariam"];
let groupC = ["Luka", "Saba"];
let allStudents = [...groupA,...groupB,...groupC]
allStudents.unshift('goga')
allStudents.push('data','tornike')
console.log(allStudents)
let bestStudents = [...allStudents.slice(0,3),...allStudents.slice(allStudents.length-2)]
console.log(bestStudents) 
// 
// 
// 
let first = [5, 10, 15];
let second = [20, 25, 30];
let third = [35, 40, 45];
let allNums= [...first,...second,...third]
let newNums = [...third,...first,...second]
newNums.unshift(0)
newNums.push(50,55)
// 
// 
// 
let activeUsers = ["Nika", "Ana", "Gio"];
let inactiveUsers = ["Luka", "Mariam"];
let newUsers = ["Saba", "Elene"];
let allUsers = [...activeUsers,...inactiveUsers,...newUsers]
let onlineUsers = [...activeUsers,...newUsers]
let finalUsers=[...allUsers.slice(0,3),...inactiveUsers,...allUsers.slice(allUsers.length-2)]
console.log(finalUsers)
// 
// 
// 
let student = {
    name: "Nika",
    age: 20,
    city: "Tbilisi"
}
let studentCopy = {...student}
studentCopy.name = 'giorgi'
studentCopy.age = 22
studentCopy.grade = 'A'
console.log(student, studentCopy)
// 
// 
// 
let personalInfo = {
    name: "Ana",
    age: 19
}
let contactInfo = {
    email: "ana@gmail.com",
    phone: "555123456"
};
let user = {...personalInfo,...contactInfo}
user.city = 'batumi'
user.age = 20
console.log(user)
// 
// 
// 
let product = {
    name: "Laptop",
    price: 2500,
    brand: "Lenovo",
    inStock: true
};
let updatedInfo = {
    price: 2200,
    inStock: false,
    discount: 300
};
let updatedProduct = {...product,...updatedInfo}
console.log(updatedProduct)
// 
// 
// 
user = {
    name: "Gio",
    age: 21
};

let address = {
    city: "Tbilisi",
    street: "Rustaveli"
};

let account = {
    username: "gio21",
    isActive: true
};
let fullUser = {...user,...address,...account}
fullUser.role='admin'
fullUser.city='qutaisi'
fullUser.isActive=false
console.log(fullUser)
// 
// 
// 
let employee = {
    firstName: "Nika",
    lastName: "Beridze",
    age: 25,
    salary: 3000,
    department: "Marketing",
    position: "Junior"
};

let promotion = {
    salary: 4500,
    position: "Senior",
    department: "Development"
};

let additionalInfo = {
    experience: 5,
    isActive: true
};
let updatedEmployee = {...employee,...promotion,...additionalInfo}
updatedEmployee.property_county='georgia'
console.log(updatedEmployee)