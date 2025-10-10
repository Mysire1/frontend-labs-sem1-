"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var process = require("node:process");
var prices = {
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
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function calculateIceCreamCost(size, toppings, hasMarshmallow) {
    var sum = 0;
    sum += prices.size[size];
    for (var _i = 0, toppings_1 = toppings; _i < toppings_1.length; _i++) {
        var topping = toppings_1[_i];
        sum += prices.toppings[topping];
    }
    if (hasMarshmallow) {
        sum += prices.marshmallow;
    }
    return sum;
}
rl.question("Choose IceCream's size(1/2): ", function (sizeInput) {
    var size = sizeInput === '2' ? 'big' : 'small';
    rl.question('Choose topping (1 - chocolate, 2 - caramel , 3- berries ): ', function (toppingsInput) {
        var toppingChoices = toppingsInput.split(',').map(function (t) { return t.trim(); });
        var toppings = [];
        if (toppingChoices.includes('1'))
            toppings.push('chocolate');
        if (toppingChoices.includes('2'))
            toppings.push('caramel');
        if (toppingChoices.includes('3'))
            toppings.push('berries');
        if (toppings.length === 0) {
            console.log("Помилка: потрібно обрати хоча б одну начинку.");
            rl.close();
            return;
        }
        rl.question("Marshmallow?(y/n): ", function (marshmallow) {
            var hasMarshmallow = marshmallow.toLowerCase().includes('y');
            var sum = calculateIceCreamCost(size, toppings, hasMarshmallow);
            console.log("Final cost: ".concat(sum));
            rl.question("Enter to finish", function () {
                rl.close();
            });
        });
    });
});
