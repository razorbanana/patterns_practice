import type { Product } from "./ProductTypes.ts"

const Factory = {
    type: "factory",
    checkProduct (){
        console.log(`the product in question is ${this.type}`)
    }
}

function FlowerFactory () {
    const obj = Object.create(Factory)
    obj.type = "flower"
    obj.createProduct = function createFlower(name: string): Product {
        return {
            name,
            type: "flower",
            action(){
                console.log(`${this.name} is blooming...`)
            }
        }
    }

    return obj
}

function CarFactory () {
    
    const obj = Object.create(Factory)

    obj.type = "car"
    obj.createProduct = function createCar(name: string): Product {
        return {
            name,
            type: "flower",
            action(){
                console.log(`${this.name} is polluting...`)
            }
        }
    }

    return obj
}


export {FlowerFactory, CarFactory}