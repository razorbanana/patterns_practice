import type { Product } from "./Product.ts"
import {FlowerProduct, CarProduct} from "./Product.ts"

abstract class Factory {

    public abstract createProduct(name?: string): Product

    public checkProduct (){
        const product = this.createProduct()
        console.log(`the product in question is ${product.type}`)
    }
}

export class FlowerFactory extends Factory{
    public createProduct(name: string): Product {
        return new FlowerProduct(name)
    }
}

export class CarFactory extends Factory{
    public createProduct(name: string): Product {
        return new CarProduct(name)
    }
}
