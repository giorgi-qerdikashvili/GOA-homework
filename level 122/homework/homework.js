class Vehicle{
    constructor(brand,model,year){
        this.brand = brand
        this.model = model
        this.year = year
    }
    start(){
        return 'car has started'
    }
    stop(){
        return 'car has stopped'
    }
}
class Car extends Vehicle{
    constructor(brand,model,year,doorCount){
        super(brand,model,year)
        this.doorCount = doorCount
    }
    drive(){
        return 'driving car'
    }
}
class Motorcycle extends Vehicle{
    constructor(brand,model,year,engine){
        super(brand,model,year)
        this.engine = engine
    }
    wheele(){
        return 'moving with only the back tire'
    }
}
console.log(new Vehicle('lex','22-a',2023))
let car1 = new Car('lexa','33',2021,5)
let moto1 = new Vehicle('lexa','33',2021,'442')
console.log(car1,moto1)
// 
// 
class Person{
    constructor(name,age,surname){
        this.name = name
        this.age = age
        this.surname = surname
    }
    introduce(){
        return this.name + this.surname
    }
}
class Student extends Person{
    constructor(name,age,surname,grade,subject){
        super(name,age,surname)
        this.grade = grade
        this.subject = subject
    }
    study(){
        return `${this.name} is studying ${this.subject}`
    }
}
class Teacher extends Person{
    constructor(name,age,surname,salary,subject){
        super(name,age,surname)
        this.salary = salary
        this.subject = subject
    }
    teach(){
        return `teacher is teaching ${this.subject}`
    }
}
let teach1 = new Teacher('nana', 34, 'usanetasvili', 1200, 'math')
let teach2 = new Teacher('saba', 54, 'barama', 1200, 'physics')
let stud1 = new Student('nika', 18, 'kekia', 12, 'english')
console.log(teach1.introduce())
console.log(teach2.introduce())
console.log(stud1.introduce())
console.log(stud1.study())
console.log(teach1.teach())
console.log(teach2.teach())
// 
// 
class Character{
    constructor(name,health,level){
        this.name = name
        this.health = health
        this.level = level
    }
    introduce(){
        return this.name + this.level
    }
    showHealth(){
        return this.health
    }
}
class Warrior extends Character{
    constructor(name,health,level,weapon){
        super(name,health,level)
        this.weapon = weapon
    }
    attack(){
        return 'attacking with ' + this.weapon
    }
}
class Mage extends Character{
    constructor(name,health,level,magicType){
        super(name,health,level)
        this.magicType = magicType 
    }
    castSpell(){
        return 'casting '+this.magicType+' spell'
    }
}
class Archer extends Character{
    constructor(name,health,level,arrowCount){
        super(name,health,level)
        this.arrowCount = arrowCount
    }
    shoot(){
        return 'archer is shooting'
    }
}
let w1 = new Warrior('luke', 200, 40, 'blockade')
let w2 = new Warrior('sam', 140, 120, 'brick')
let ma1 = new Mage('peter', 400, 220, 'pen')
let ma2 = new Mage('jake', 220, 310, 'extendogrip')
let a1 = new Archer('dane', 600, 1990, 'wrench')
let a2 = new Archer('sana', 240, 402, 'stick')
console.log(w1.introduce(), w1.showHealth(), w1.attack(), w1)
console.log(w2.introduce(), w2.showHealth(), w2.attack(), w2)
console.log(ma1.introduce(), ma1.showHealth(), ma1.castSpell(), ma1)
console.log(ma2.introduce(), ma2.showHealth(), ma2.castSpell(), ma2)
console.log(a1.introduce(), a1.showHealth(), a1.shoot(), a1)
console.log(a2.introduce(), a2.showHealth(), a2.shoot(), a2)
// 
// 
class LibraryItem{
    constructor(title,author,year){
        this.title = title
        this.author = author
        this.year = year
    }
    showInfo(){
        return this.title + ' ' + this.title + ' ' + this.author + " " + this.year
    }
    getAge(){
        return 2026 - this.year
    }
}
class Book extends LibraryItem{
    constructor(title,author,year,pages,genre){
        super(title,author,year)
        this.pages = pages
        this.genre = genre
    }
    read(){
        return 'Reading ' + this.title 
    }
}
class Magazine extends LibraryItem{
    constructor(title,author,year,issueNumber,month){
        super(title,author,year)
        this.issueNumber = issueNumber
        this.month = month
    }
    open(){
        return this.title + ' is open'
    }
}
let b1 = new Book('Tott', 'mara', 20, 5, 'none')
let b2 = new Book('make', 'seria', 332, 205, 'none')
let m1 = new Magazine('rival', 'chris', 1998, 'hero')
let m2 = new Magazine('that unending Conviction', 'mark', 2008, 'philosophy')
console.log(b1.getAge())
console.log(b2.getAge())
console.log(m1.getAge())
console.log(m2.getAge())
console.log(b1.read())
console.log(b2.read())
console.log(m1.open())
console.log(m2.open())
console.log(b1.showInfo())
console.log(b2.showInfo())
console.log(m1.showInfo())
console.log(m2.showInfo())
// 
// 
class Product{
    constructor(name,price,brand){
        this.name = name
        this.price = price
        this.brand = brand
    }
    showInfo(){
        return this.name + ' ' + this.price + ' ' + this.brand
    }
    showPrice(){
        return this.price
    }
}
class Phone extends Product{
    constructor(name,price,brand,storage,camera){
        super(name,price,brand)
        this.storage = storage
        this.camera = camera
    }
    takePhoto(){
        return 'taking a photo'
    }
}
class laptop extends Product{
    constructor(name,price,brand,ram,processor){
        super(name,price,brand)
        this.ram = ram
        this.processor = processor
    }
    runProgram(){
        return 'Running'
    }
}
class Headphones extends Product{
    constructor(name,price,brand,wierless,battery){
        super(name,price,brand)
        this.wierless = wierless
        this.battery = battery
    }
    playMusic(){
        return 'Playing music'
    }
}
let p1 = new Phone('huawai-5',900,'huawai','32gb','yes')
let p2 = new Phone('xainu-5',9200,'xainu','332gb','yes')
let l1 = new laptop('huawai-5222',3000,'huawai','132gb','ryzen')
let l2 = new laptop('huawai-5223',4000,'huawai','133gb','ryzen+')
let h1 = new Headphones('nike',5,'nike','nah','12')
let h2 = new Headphones('lin',40,'lin','ya','24')
console.log(p1.showInfo(),p1.showPrice(),p1.takePhoto())
console.log(p2.showInfo(),p2.showPrice(),p2.takePhoto())
console.log(l1.showInfo(),l1.showPrice(),l1.runProgram())
console.log(l2.showInfo(),l2.showPrice(),l2.runProgram())
console.log(h1.showInfo(),h1.showPrice(),h1.playMusic())
console.log(h2.showInfo(),h2.showPrice(),h2.playMusic())
