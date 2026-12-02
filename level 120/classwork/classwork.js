function calculateScores(studentName, subject, ...scores){
    console.log(scores.reduce((a,c)=>a+c,0),scores.reduce((a,c)=>a+c,0)/scores.length)
    if(scores.reduce((a,c)=>a+c,0)/scores.length >= 90){
        console.log('excellent')
    }
    else if(scores.reduce((a,c)=>a+c,0)/scores.length >= 70){
        console.log('good')
    }
    else{
        console.log('needs improvement')
    }
}
calculateScores('nino', 'math', 3,5,1,54,21,4,32)
calculateScores('nana', 'math', 92,59,94,54,81,94,32)
calculateScores('nini', 'math', 312,53,41,154,221,94,132)

const students = ["Goga", "Nika", "Ana", "Luka", "Mariam", "Gio"]
let [nam1 ,nam2, ...otherStudents] = students
console.log(nam1,nam2,otherStudents)
otherStudents = [...otherStudents, 'saba']
// 
const employee = {
    name: "Goga",
    age: 22,
    position: "Developer",
    salary: 3000,
    city: "Tbilisi",
    experience: 3
}
let {name,position,...otherInfo}=employee
console.log(name,position,otherInfo)
updatedEmploee = {...otherInfo,department: 'IT'}