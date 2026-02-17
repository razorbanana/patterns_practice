const facObject = {
    [Symbol.iterator](){
        let i = 0, value = 1
        return {
            [Symbol.iterator]: this,
            next(){
                i++
                value *= i
                return {value: {i, value}, done: false}
            },
            return(){
                console.log("I quit")
                return {value: {i, value}, done: true}
            }
        }
    }
}

for (let i of facObject){
    console.log(`${i.i}'s factorial is ${i.value}`)
    if (i.value > 100000){
        break
    }
}