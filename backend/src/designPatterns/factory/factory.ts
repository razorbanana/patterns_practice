import {FlowerFactory, CarFactory} from "./classImpl/FactoryClass.ts" 

const flowerFactory1 = new FlowerFactory()
const sunflower = flowerFactory1.createProduct("sunflower")
sunflower.action()
flowerFactory1.checkProduct()
const carFactory1 = new CarFactory()
const mersedes = carFactory1.createProduct("mersedes")
mersedes.action()