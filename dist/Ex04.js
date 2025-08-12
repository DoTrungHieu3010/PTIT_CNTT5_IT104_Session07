class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    displayInfor() {
        console.log(`${this.name}`);
    }
}
class Student extends Person {
    id;
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfor() {
        super.displayInfor();
        console.log(`${this.id}`);
    }
}
class Teacher extends Person {
    subject;
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfor() {
        super.displayInfor();
        console.log(`${this.subject}`);
    }
}
const student = new Student("a", "abc123");
const teacher = new Teacher("b", "toan");
student.displayInfor();
teacher.displayInfor();
export {};
