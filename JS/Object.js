const Student = {
    name : "Tulachand Meher",
    age : 21,
    course : "B.Sc. Computer Science",

    study : function() {
        console.log(this.name," is Studying");
    },

    sleep : function() {
        console.log(this.name," is Sleeping");
    },

    eat : function() {
        console.log(this.name," is Eating");
    }
} 

console.log(Student.name);
console.log(Student.age);
console.log(Student.course);
Student.study();
Student.sleep();
Student.eat();