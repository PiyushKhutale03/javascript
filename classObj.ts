class Dog {
  name: string;
  breed: string;

  constructor(dogName: string, dogBreed: string) {
    this.name = dogName;
    this.breed = dogBreed;
  }

  bark() {
    console.log(this.name + " says: Woof! Woof!");
  }
}


const myPet = new Dog("Buddy", "Golden Retriever");

console.log(myPet.name);      
myPet.bark();            