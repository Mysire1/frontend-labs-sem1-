var Cat = /** @class */ (function () {
    function Cat(name, age) {
        this.name = name;
        this.age = age;
        this.sound = 'Мяу!';
    }
    Cat.prototype.move = function () {
        return "Cat";
    };
    return Cat;
}());
var Bird = /** @class */ (function () {
    function Bird(name, age) {
        this.name = name;
        this.age = age;
        this.sound = 'Чирік!';
    }
    Bird.prototype.move = function () {
        return "Bird";
    };
    return Bird;
}());
var Fish = /** @class */ (function () {
    function Fish(name, age) {
        this.name = name;
        this.age = age;
        this.sound = 'Буль!';
    }
    Fish.prototype.move = function () {
        return "Fish";
    };
    return Fish;
}());
var myCat = new Cat('Чуча', 3);
var myBird = new Bird('Біг Боб', 1);
var myFish = new Fish('Карасік', 2);
console.log("".concat(myCat.name, " \u043A\u0430\u0436\u0435: ").concat(myCat.sound, " ").concat(myCat.move()));
console.log("".concat(myBird.name, " \u043A\u0430\u0436\u0435: ").concat(myBird.sound, " ").concat(myBird.move()));
console.log("".concat(myFish.name, " \u043A\u0430\u0436\u0435: ").concat(myFish.sound, " ").concat(myFish.move()));
