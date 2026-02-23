class Person {
	constructor(name,age){
		this.name=name;
		this.age=age;
	}
	greet(){
		console.log("hello,my name is ${this.name} and I'm ${this.age} years old.");
	}
}
const person1=new Person("Anisha",21);
person1.greet();