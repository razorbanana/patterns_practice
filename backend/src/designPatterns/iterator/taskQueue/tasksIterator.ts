type TasksQueue = {
    queue: Array<()=>any>,
    [Symbol.iterator]: () => { [Symbol.iterator]: TasksQueue; next(): {value: any | undefined, done: false|true}; return(): { value: undefined; done: boolean; }; }
}

const tasks: TasksQueue = {
    queue: [],
    [Symbol.iterator](){
        const queue = this.queue
        return {
            [Symbol.iterator]: this,
            next(){
                const toDo = queue.shift()
                if(toDo !== undefined){
                    return {value: toDo(), done: false}
                }else{
                    console.log("there is no work for me")
                    return {value: undefined, done: true}
                }
            },
            return(){
                console.log("I am done")
                return {value: undefined, done: true}
            }
        }
    }
}

tasks.queue.push(()=>console.log("first task"))
tasks.queue.push(()=>console.log("second task"))
tasks.queue.push(()=>console.log("third task"))
console.log("\n3 tasks are added")

console.log("\nwe will create iterator")
const it = tasks[Symbol.iterator]()
console.log("\nlets run 1 of them")
it.next()
console.log("\nadd 1 more task")
tasks.queue.push(()=>console.log("forth task"))

console.log("\nlets run second")
it.next()

console.log("\nlets finish???")
for (let task of tasks){

}

console.log("\nwill we be able to add one more task???")
tasks.queue.push(()=>console.log("fifth task"))

console.log("\nlets try to use iterator")
it.next()

console.log("\nwill we be able to add more tasks and use for of???")
tasks.queue.push(()=>console.log("6 task"))
tasks.queue.push(()=>console.log("7 task"))

console.log("\nfor of:")
for (let task of tasks){

}

console.log("\nmaybe idle request reset it, lets try again prev step")
tasks.queue.push(()=>console.log("8 task"))
tasks.queue.push(()=>console.log("9 task"))

console.log("\nfor of:")
for (let task of tasks){

}