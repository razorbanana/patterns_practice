import {FlowerFactory as FlowerFactory1, CarFactory as CarFactory1 } from "./classImpl/FactoryClass.ts" 
import {FlowerFactory as FlowerFactory2, CarFactory as CarFactory2 } from "./objDelegationImpl/FactoryObjectDelegation.ts"
console.log(`\nLet's check our class implementation\n`)

const flowerFactory1 = new FlowerFactory1()
const sunflower = flowerFactory1.createProduct("sunflower")
sunflower.action()
flowerFactory1.checkProduct()
const carFactory1 = new CarFactory1()
const mersedes = carFactory1.createProduct("mersedes")
mersedes.action()

console.log(`\nLet's check our class implementation\n`)

const flowerFactory2 = FlowerFactory2()
const violet = flowerFactory2.createProduct("violet")
violet.action()
flowerFactory2.checkProduct()
const carFactory2 = CarFactory2()
const audi = carFactory2.createProduct("audi")
audi.action()

