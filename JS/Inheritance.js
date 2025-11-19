class Employee {
    name;
    salary;
    id;

    work() {
        console.log(this.name, "is Working");
    }

    project() {
        console.log(this.name, "is working on project");
    }
}


class Developer extends Employee {
    project() {
        console.log(this.name, "is working on development project");
    }   
}


class Tester extends Employee {
    project() {
        console.log(this.name, "is working on testing project");
    }
}

const emp1 = new Developer();
emp1.name = "Tulachand Meher";
emp1.id = 101;
emp1.salary = 50000;
console.log(`Name: ${emp1.name}, ID: ${emp1.id}, Salary: ${emp1.salary}`);
emp1.work();
emp1.project();

const emp2 = new Tester();
emp2.name = "Amit Kumar";
emp2.id = 102;
emp2.salary = 40000;
console.log(`Name: ${emp2.name}, ID: ${emp2.id}, Salary: ${emp2.salary}`);
emp2.work();
emp2.project();

const emp3 = new Employee();
emp3.name = "Ravi Singh";
emp3.id = 103;
emp3.salary = 30000;
console.log(`Name: ${emp3.name}, ID: ${emp3.id}, Salary: ${emp3.salary}`);
emp3.work();
emp3.project();
