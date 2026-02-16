export interface Product {
    type: string,
    name: string,
    action(): void
}

export class FlowerProduct implements Product {
    public type: string
    public name: string

    constructor (name: string = "") {
        this.type = "flower",
        this.name = name
    }

    public action(): void {
        console.log(`${this.name} is blooming...`)
    }
}

export class CarProduct implements Product {
    public type: string
    public name: string

    constructor (name: string) {
        this.type = "car",
        this.name = name
    }

    public action(): void {
        console.log(`${this.name} is polluting...`)
    }
}