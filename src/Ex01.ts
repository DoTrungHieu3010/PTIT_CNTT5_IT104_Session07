class Employee {
    name: string
    protected company: string
    private phone: string

    printInfor(): void {
        console.log(`${this.name} - ${this.company} - ${this.phone}`);
    }

    constructor (name: string, company: string, phone: string){
        this.name = name
        this.company = company
        this.phone = phone
    }
}

class Manager extends Employee {
    teamSize: number
    constructor(name: string, company: string, phone: string, teamSize: number){
        super(name, company, phone)
        this.teamSize = teamSize
    }
    printInfor(): void {
        super.printInfor()
        console.log(`${this.teamSize}`);
    }
}

const employee = new Manager("a", "b", "123456789", 5)
employee.printInfor()
