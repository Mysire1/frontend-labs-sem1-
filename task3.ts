abstract class Car {
    protected brand: string;
    protected model: string;
    private year: number;

    constructor(brand: string, model: string, year: number) {
        this.brand = model;
        this.model = model;
        this.year = year;
    }

    getYear(): number {
        return this.year;
    }

    abstract getDescription(): void;
}

class Ford extends Car {
    public country: string = "USA";

    constructor(brand: string, model: string, year: number) {
        super(brand, model, year);
    }

    getDescription() {
        console.log(`\n
            Автомобіль: ${this.brand} ${this.model}
            Рік випуску: ${this.getYear()}
            Країна виробник: ${this.country}`)
    }
}

class Audi extends Car {
    private isQuattro: boolean;

    constructor(brand: string, model: string, year: number, isQuattro: boolean) {
        super(brand, model, year);
        this.isQuattro = isQuattro;
    }

    getDescription() {
        console.log(`\n
            Автомобіль: ${this.brand} ${this.model}
            Рік випуску: ${this.getYear()}
            Гуаттро?: ${this.isQuattro}`)
    }
}

const mustang = new Ford('Ford', 'Mustang', 2022);

const a6 = new Audi('Audi', 'A6', 2021, true);

mustang.getDescription();
a6.getDescription();