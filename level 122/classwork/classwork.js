class Car{
    constructor(brand, model, year, color){
        this.brand = brand
        this.model = model
        this.year = year
        this.color = color
    }
    getInfo(){
        return this.brand + this.model + this.year + this.color
    }
    changeColor(newColor){
        return this.color = newColor
    }
    getAge(){
        return 2026 - this.year
    }
    startEngine(){
        return 'Engine ready!'
    }
}
let car1 = new Car('bmw','g5',2014,'white')
console.log(car1.getInfo())
console.log(car1.changeColor('black'))
console.log(car1.getInfo())
console.log(car1.getAge())
console.log(car1.startEngine())