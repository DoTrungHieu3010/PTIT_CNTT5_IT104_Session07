class Vehicle {
    name;
    speed;
    id;
    slowDown(ChangeSpeed) {
        this.speed -= ChangeSpeed;
        return this.speed;
    }
    speedUp(ChangeSpeed) {
        this.speed += ChangeSpeed;
        return this.speed;
    }
    showSpeed() {
        return this.speed;
    }
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
}
class Bicycle extends Vehicle {
    gear;
    showInfo() {
        console.log(`${this.name} - ${this.speed} - ${this.id} - ${this.gear}`);
    }
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
}
const a = new Bicycle("a", 100, 1, 6);
console.log(`${a.showSpeed()}`);
console.log(`${a.slowDown(20)}`);
console.log(`${a.speedUp(10)}`);
a.showInfo();
export {};
