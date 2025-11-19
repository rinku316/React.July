class Animal {
    constructor(name) {
        this.name = name;

    }

    speak() {
        console.log(this.name + ' makes noises.');
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }

    speak() {
        console.log(this.name + ' barks.');
    }

    showDetails() {
    console.log(`Dog's Name: ${this.name}, Breed: ${this.breed}`);
    }
}



const animal = new Animal('Generic Animal');
animal.speak(); // Generic Animal makes noises.
const dog = new Dog('Buddy', 'Golden Retriever');
dog.speak(); // Buddy barks.
dog.showDetails(); // Dog's Name: Buddy, Breed: Golden Retriever
