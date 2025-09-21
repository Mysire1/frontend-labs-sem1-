import * as readline from 'readline';
import * as process from "node:process";

const prices = {
    size: {
        small: 10,
        big: 25
    },
    toppings: {
        chocolate: 5,
        caramel: 6,
        berries: 10
    },
    marshmallow: 5
};

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

type Size = 'small' | 'big';
type Topping = 'chocolate' | 'caramel' | 'berries';

function calculateIceCreamCost(size: Size, toppings: Topping[], hasMarshmallow: boolean): number {
    let sum = 0;

    sum += prices.size[size];
    for (const topping of toppings) {
        sum += prices.toppings[topping];
    }

    if (hasMarshmallow) {
        sum += prices.marshmallow;
    }

    return sum;
}

rl.question("Choose IceCream's size(1/2): ", (sizeInput: string) => {
        const size: Size = sizeInput === '2' ? 'big' : 'small';

    rl.question('Choose topping (1 - chocolate, 2 - caramel , 3- berries ): ', (toppingsInput: string) => {
        const toppingChoices = toppingsInput.split(',').map(t => t.trim());
        const toppings: Topping[] = [];

        if (toppingChoices.includes('1')) toppings.push('chocolate');
        if (toppingChoices.includes('2')) toppings.push('caramel');
        if (toppingChoices.includes('3')) toppings.push('berries');

        if (toppings.length === 0) {
            console.log("Помилка: потрібно обрати хоча б одну начинку.");
            rl.close();
            return;
        }

        rl.question("Marshmallow?(y/n): ", (marshmallow: string) => {
            const hasMarshmallow = marshmallow.toLowerCase().includes('y');

            const sum = calculateIceCreamCost(size, toppings, hasMarshmallow);
            console.log(`Final cost: ${sum}`);

            rl.question("Enter to finish", () => {
                rl.close();
            });
        })
    });
});
