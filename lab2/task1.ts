interface Animal {
    name: string;
    age: number;
    sound: string;
    move(): string;
}

class Cat implements Animal {
    age: number;
    name: string;
    sound: string;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
        this.sound = 'Мяу!';
    }

    move(): string {
        return "Cat";
    }
}

class Bird implements Animal {
    age: number;
    name: string;
    sound: string;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
        this.sound = 'Чирік!';
    }

    move(): string {
        return "Bird";
    }

}

class Fish implements Animal {
    age: number;
    name: string;
    sound: string;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
        this.sound = 'Буль!';
    }

    move(): string {
        return "Fish";
    }
}

const myCat = new Cat('Чуча', 3);
const myBird = new Bird('Біг Боб', 1);
const myFish = new Fish('Карасік', 2);

console.log(`${myCat.name} каже: ${myCat.sound} ${myCat.move()}`);
console.log(`${myBird.name} каже: ${myBird.sound} ${myBird.move()}`);
console.log(`${myFish.name} каже: ${myFish.sound} ${myFish.move()}`);
