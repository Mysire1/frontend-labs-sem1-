var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Employee = /** @class */ (function () {
    function Employee(name, age, salary) {
        this.name = name;
        this.age = age;
        this.salary = salary;
        this.name = name;
        this.age = age;
        this.salary = salary;
    }
    Employee.prototype.pay = function () {
        console.log("".concat(this.name, " \u0437 ").concat(this.salary, " \u043D\u0430 \u043C\u0456\u0441\u044F\u0446\u044C"));
    };
    Employee.prototype.getName = function () {
        return this.name;
    };
    return Employee;
}());
var Developer = /** @class */ (function (_super) {
    __extends(Developer, _super);
    function Developer() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Developer.prototype.getAnnualBonus = function () {
        return this.salary * 12 * 0.10;
    };
    return Developer;
}(Employee));
var Manager = /** @class */ (function (_super) {
    __extends(Manager, _super);
    function Manager() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Manager.prototype.getAnnualBonus = function () {
        return this.salary * 12 * 0.20;
    };
    return Manager;
}(Employee));
var employees = [
    new Developer("Олексій", 30, 4000),
    new Manager("Евгеній", 45, 6500),
    new Developer("Андрійко", 25, 3500),
    new Manager("Маказзе", 50, 7000)
];
var totalBonus = 0;
employees.forEach(function (employee) {
    var bonus = employee.getAnnualBonus();
    totalBonus += bonus;
    console.log("\u0421\u043F\u0456\u0432\u0440\u043E\u0431\u0456\u0442\u043D\u0438\u043A: ".concat(employee.getName(), ", \u0411\u043E\u043D\u0443\u0441: ").concat(bonus, " \u0433\u0440\u043D"));
    employee.pay();
});
console.log("\u0417\u0430\u0433\u0430\u043B\u044C\u043D\u0430 \u0441\u0443\u043C\u0430 \u0431\u043E\u043D\u043A\u0441\u0456\u0432: ".concat(totalBonus));
