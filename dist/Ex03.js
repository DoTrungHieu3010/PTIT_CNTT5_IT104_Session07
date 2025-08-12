class Animal {
    name;
    printName() {
        return this.name;
    }
    constructor(name) {
        this.name = name;
    }
}
class Cat extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        return "Meo meo";
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        return "Gau gau";
    }
}
const cat = new Cat("kitty");
const dog = new Dog("Jack");
console.log(`${cat.makeNoise()}`);
console.log(`${cat.printName()}`);
console.log(`${dog.makeNoise()}`);
console.log(`${dog.printName()}`);
export {};
