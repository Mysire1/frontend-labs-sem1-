interface Payable {
    pay():void;
}

abstract class Employee implements Payable {
    constructor(protected name:string, protected age:number, protected salary:number) {
        this.name=name;
        this.age=age;
        this.salary=salary;
    }

    abstract getAnnualBonus(): number;

    pay(): void {
        console.log(`${this.name} з ${this.salary} на місяць`);
    }

    getName(): string {
        return this.name;
    }

}

class Developer extends Employee {
    getAnnualBonus(): number {
        return this.salary * 12 * 0.10;
    }
}

class Manager extends Employee {
    getAnnualBonus(): number {
        return this.salary * 12 * 0.20;
    }
}

const employees: Employee[] = [
    new Developer("Олексій", 30, 4000),
    new Manager("Евгеній", 45, 6500),
    new Developer("Андрійко", 25, 3500),
    new Manager("Маказзе", 50, 7000)
];

let totalBonus: number = 0;

employees.forEach(employee => {
    const bonus = employee.getAnnualBonus();
    totalBonus += bonus;
    console.log(`Співробітник: ${employee.getName()}, Бонус: ${bonus} грн`);
    employee.pay();
});

console.log(`Загальна сума бонксів: ${totalBonus}`);