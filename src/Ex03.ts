abstract class Animal {
    name: string

    abstract makeNoise(): string

    printName(): string{
        return this.name
    }

    constructor(name: string){
        this.name = name
    }
}

class Cat extends Animal {
    constructor (name: string){
        super(name)
    }
    makeNoise(): string {
        return "Meo meo"
    }
}

class Dog extends Animal {
    constructor (name: string){
        super(name)
    }
    makeNoise(): string {
        return "Gau gau"
    }
}

const cat = new Cat("kitty")
const dog = new Dog("Jack")
console.log(`${cat.makeNoise()}`);
console.log(`${cat.printName()}`);
console.log(`${dog.makeNoise()}`);
console.log(`${dog.printName()}`);
