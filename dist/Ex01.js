class Employee {
    name;
    company;
    phone;
    printInfor() {
        console.log(`${this.name} - ${this.company} - ${this.phone}`);
    }
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
}
class Manager extends Employee {
    teamSize;
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfor() {
        super.printInfor();
        console.log(`${this.teamSize}`);
    }
}
const employee = new Manager("a", "b", "123456789", 5);
employee.printInfor();
export {};
