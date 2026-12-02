function analyzeNumbers(name,...numebrs){
    console.log(name,numebrs.reduce((a,b)=>a+b,0),Math.max(...numebrs),Math.min(...numebrs))
}
analyzeNumbers('lika', 3,5,2,6,23,5,376,3)
// 
// 
function createCart(name, ...products){
    return{
        name,
        products
    }
}
let c1 = createCart('parts','engine','distributor')
let parts2 = ['accelerelator']
c1 = {...c1 , ...parts2}
let c2 = createCart('buy', ...parts2)
// 
// 
const scores = [95, 88, 76, 92, 65, 100, 81]
let [scr1,scr2,...rest] = scores
let l1 = [scr1,scr2, 10]
// spred rogor gamoviyeno qulebis gadasatanad
l1 = [...l1, ...rest]
sum = 0
l1.forEach(a=>sum+=a)
console.log(sum)
// 
// 
const players = ["Goga", "Nika", "Luka", "Gio", "Saba", "Davit"];
let [capitan,vicecapitan,...rst] = players
rst = [...rst,'giorgi']
let p2 = ['newcapitan', ...rest]
// 
// 
const user = {
    name: "Goga",
    age: 22,
    city: "Tbilisi",
    profession: "Developer",
    experience: 3,
    salary: 2500
}
let {name, age, ...props} = user
let user2 = {...user, salary: 3500, isEmployed: true}
// 
// 
const phone = {
    brand: "Samsung",
    model: "S24",
    price: 2500,
    color: "Black",
    storage: 256,
    battery: 95
}
let {brand,model, ...property} =phone
l1 = {...property, price: 2200, color: 'white', isAvalible: true}
// 
// 
const exam = {
    student: "Nika",
    subject: "JavaScript",
    scores: [90, 85, 95, 80, 100],
    teacher: "Goga",
    status: "Completed"
}
let {student, scores: scores2, ...rst2} = exam
let scores3 = [...scores2, 100]
let l3 = {...exam, scores: scores3, status: 'Excellent'}
// 
// 
const employee = {
    name: "Giorgi",
    position: "Frontend Developer",
    salary: 3000,
    age: 25,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    city: "Tbilisi"
}
let {name: nam1, skills,...rst3} =employee
skills = [...skills, 'Node.js', 'MongoDB']
let employee2 = {...employee, salary : 4000, isSenoir:true}
// 
// 
const order = {
    orderId: 101,
    customer: "Goga",
    products: ["Laptop", "Mouse", "Keyboard", "Monitor"],
    prices: [2500, 50, 120, 700],
    city: "Tbilisi",
    status: "Pending"
}
let {orderId, products, prices, ...las} = order
products = [...products, 'Headphones']
let [pr1,pr2,...rst4] = prices
let prod2 = [...prices, 200]
las = {...las, status:'completed'}
console.log(prices.reduce((a,b)=>a+b))
// 
// 
const character = {
    name: "Shadow",
    level: 10,
    health: 100,
    energy: 80,
    weapons: ["Sword", "Bow", "Dagger"],
    skills: ["Attack", "Defense", "Stealth"],
    country: "Georgia"
}
let {name:name4,level,weapons,...rst5} = character
let [mainweapon, ...otrwpn] = weapons
let [mainskill,...otherskill] = rst5.skills
weapons = [...weapons, 'Magic staff']
skills = [mainskill, ...otherskill, 'healing']
let newcar = {...character, level: 15, health: 150, energy: 100}
// 
// 
class studen{
    constructor(firstname,lastname,age,grade){
        return{ 
            firstname,
            lastname,
            age,
            grade
        }
    }
}
console.log(new studen('exname','exsur',32,77))
console.log(new studen('exname2','exsur2',12,27))
console.log(new studen('exname3','exsur3',24,100))
// 
// 
class car{
    constructor(brand,model,year,color){
        return{ 
            brand,
            model,
            year,
            color
        }
    }
}
console.log(new car('brs', '23-lr',2021,'gray'))
console.log(new car('model88', 'magra-221',2031,'gray'))
// 
// 
// 
class univers{
    constructor(name,city,studentCount,faculties,isPublic){
        return{ 
            name,
            city,
            studentCount,
            faculties,
            isPublic
        }
    }
}
console.log(new univers('maka-54', 't',224,4,true))
console.log(new univers('sansa-2', 'g',22011, 22, false))
console.log(new univers('lena-1', 'j',92691, 322, false))
// 
// 
class sup{
    constructor(name,rname,age,pwr,city){
        return{ 
            name,
            rname,
            age,
            pwr,
            city
        }
    }
}
console.log(new sup('mange', 'errata',43,'teleportaton','nevgorad'))
console.log(new sup('BIG G', 'fred',29,'moral suport',NaN))