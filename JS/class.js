class Student {
    id;
    name;
    age;
    institute = "Kodnest";

    study() {
        console.log(this.name," is Studying");
    }

    sleep() {
        console.log(this.name," is Sleeping");
    }

    eat() {
        console.log(this.name," is Eating");
    }
}

    // object creation
   const s1 = new Student();
    s1.id = 101;
    s1.name = "Tulachand Meher";
    s1.age = 21;
    console.log(`Id is ${s1.id}`);
    console.log(`Name is ${s1.name}`);
    console.log(`Age is ${s1.age}`);
    console.log(`Institute is ${s1.institute}`);
    s1.study();
    s1.sleep();
    s1.eat();

    const s2 = new Student();
    s2.id = 102;
    s2.name = "Amit Kumar";
    s2.age = 22;
    console.log(`Id is ${s2.id}`);
    console.log(`Name is ${s2.name}`);
    console.log(`Age is ${s2.age}`);
    console.log(`Institute is ${s2.institute}`);
    s2.study();
    s2.sleep();
    s2.eat();
