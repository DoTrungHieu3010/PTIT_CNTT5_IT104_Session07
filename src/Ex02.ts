class Vehicle {
    protected name: string
    protected speed: number
    protected id: number

    slowDown(ChangeSpeed: number): number {
        this.speed -= ChangeSpeed
        return this.speed
    }

    speedUp(ChangeSpeed: number): number {
        this.speed += ChangeSpeed
        return this.speed
    }

    showSpeed(): number {
        return this.speed
    }

    constructor(name: string, speed: number, id: number) {
        this.name = name
        this. speed = speed
        this.id = id
    }
}

class Bicycle extends Vehicle {
    private gear: number
    showInfo(): void {
        console.log(`${this.name} - ${this.speed} - ${this.id} - ${this.gear}`);
    }
    constructor(name: string, speed: number, id: number, gear: number){
        super(name, speed, id)
        this.gear = gear
    }
}

const a = new Bicycle("a", 100, 1, 6)
console.log(`${a.showSpeed()}`);
console.log(`${a.slowDown(20)}`);
console.log(`${a.speedUp(10)}`);
a.showInfo()