// Person Class

class Person {
    constructor(firstName, lastName, age, gender, height) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
        this.gender = gender;
        this.height = height;
    }

    introduce() {
        console.log(`Hi, my name is ${this.firstName} ${this.lastName}. I am ${this.age} years old, ${this.height} tall and I am a ${this.gender}.`);
    }

}

const person1 = new Person("Charles", "Xavier", 19, "male", "6ft 5in");
const person2 = new Person("Erika", "Jones", 17, "female", "5ft 7in");

person1.introduce();
person2.introduce();

console.log("--------------------------------------------------------------------------------------------");
// Student Class extending Person

class Student extends Person {
    constructor(firstName, lastName, age, gender, height, studentId, degreeProgram) {
        super(firstName, lastName, age, gender, height);
        this.studentId = studentId;
        this.degreeProgram = degreeProgram;
    }

    study() {
        console.log(`${this.firstName} is studying hard for her ${this.degreeProgram} exams`);
    }
    
    introduce() {
        console.log(`Hi, my name is ${this.firstName} ${this.lastName}. I am ${this.age} years old, ${this.height} tall and I am a ${this.gender} with student ID:${this.studentId} studying ${this.degreeProgram}.`);
    }
}

const student1 = new Student("Lara", "Croft", 21, "female", "5ft 9in","STU001", "Archaeology");

student1.introduce();
student1.study();

console.log("--------------------------------------------------------------------------------------------");


const studentArray = [
    {
        firstName: "John",
        lastName: "Doe",
        age: 20,
        gender: "male",
        height: "6ft",
        studentId: "STU002",
        degreeProgram: "Computer Science"
    },
    {
        firstName: "Jane",
        lastName: "Smith",
        age: 17,
        gender: "female",
        height: "5ft 6in",
        studentId: "STU003",
        degreeProgram: "Biology"
    },
    {
        firstName: "Mike",
        lastName: "Johnson",
        age: 19,
        gender: "male",
        height: "5ft 10in",
        studentId: "STU004",
        degreeProgram: "Mathematics"
    }   
];

studentArray.forEach(studentData => {
    const student = new Student(
        studentData.firstName,
        studentData.lastName,
        studentData.age,
        studentData.gender,
        studentData.height,
        studentData.studentId,
        studentData.degreeProgram
    );
    // student.introduce();
    // student.study();
});

console.log(studentArray);

console.log("--------------------------------------------------------------------------------------------");
//function to search student by studentId
function findStudentById(studentId) {
    return studentArray.find(student => student.studentId === studentId);
}

// findStudentById("STU003");
console.log(findStudentById("STU002"));

console.log("--------------------------------------------------------------------------------------------");

//function to display only students older than 18
function getStudentsOlderThan18() {
    return studentArray.filter(student => student.age > 18);
}
console.log(getStudentsOlderThan18());

console.log("--------------------------------------------------------------------------------------------");

//Use objects, loops, and array methods
//Use .map(), .filter(), or .find() at least once.
const studentNames = studentArray.map(student => `${student.firstName} ${student.lastName}`);
console.log(studentNames);

console.log("--------------------------------------------------------------------------------------------");

const femaleStudents = studentArray.filter(student => student.gender === "female");
console.log(femaleStudents);

console.log("--------------------------------------------------------------------------------------------");

const studentWithId = studentArray.find(student => student.studentId === "STU004");
console.log(studentWithId);

console.log("--------------------------------------------------------------------------------------------");
//Use template literals for clean output.
studentArray.forEach(student => {
    console.log(`Student Name: ${student.firstName} ${student.lastName}, Age: ${student.age}, Gender: ${student.gender}, Height: ${student.height}, Student ID: ${student.studentId}, Degree Program: ${student.degreeProgram}`);
});

console.log("--------------------------------------------------------------------------------------------");
//Teacher class that also extends Person
class Teacher extends Person {
    constructor(firstName, lastName, age, gender, height, employeeId, subject) {
        super(firstName, lastName, age, gender, height);
        this.employeeId = employeeId;
        this.subject = subject;
    }
    teach() {
        if (this.gender === "male") {
            console.log(`Mr. ${this.firstName} is teaching ${this.subject}`);
        } else {
            console.log(`Mrs. ${this.firstName} is teaching ${this.subject}`);
        }
    }
}
const teacher1 = new Teacher("Albert", "Okorocha", 52, "male", "6ft", "EMP001", "Physics");
const teacher2 = new Teacher("Mary", "Johnson", 43, "female", "5ft 5in", "EMP002", "Chemistry");
teacher1.teach();
teacher2.teach();//