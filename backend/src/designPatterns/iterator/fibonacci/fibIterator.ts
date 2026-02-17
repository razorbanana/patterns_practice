const fibObject = {
    [Symbol.iterator](){
        let prev = 1, current = 1
        return {
            [Symbol.iterator]: this,
            next(){
                var temp = current
                current = current + prev
                prev = temp
                return {value: temp, done: false}
            },
            return(){
                console.log("I quit")
                return {value: current, done: true}
            }
        }
    }
}

for (let f of fibObject){
    console.log(f)
    if (f > 100){
        break
    }
}