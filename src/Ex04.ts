abstract class Person {
    name: string

    constructor(name: string) {
        this.name = name
    }

    displayInfor(): void {
        console.log(`${this.name}`);
    }
}

class Student extends Person {
    id: string

    constructor(name: string, id: string){
        super(name)
        this.id = id
    }

    displayInfor(): void {
        super.displayInfor()
        console.log(`${this.id}`);
    }
}

class Teacher extends Person {
    subject: string

    constructor (name: string, subject: string){
        super(name)
        this.subject = subject
    }

    displayInfor(): void {
        super.displayInfor()
        console.log(`${this.subject}`)
    }
}

const student = new Student("a", "abc123")
const teacher = new Teacher("b", "toan")
student.displayInfor()
teacher.displayInfor()