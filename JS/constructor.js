    class Student {
        constructor(id,name) {
            this.id = id;
            this.name = name;
        }
        study() {
            console.log(this.name," is Studying");
        }

        sleep() {
            console.log(this.name," is Sleeping");
        }
    }

    const s1 = new Student(101, "Tulachand Meher");
    console.log(`ID is ${s1.id}`);
    console.log(`Name is ${s1.name}`);
    s1.study();
    s1.sleep();