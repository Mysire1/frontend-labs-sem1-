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
var Car = /** @class */ (function () {
    function Car(brand, model, year) {
        this.brand = model;
        this.model = model;
        this.year = year;
    }
    Car.prototype.getYear = function () {
        return this.year;
    };
    return Car;
}());
var Ford = /** @class */ (function (_super) {
    __extends(Ford, _super);
    function Ford(brand, model, year) {
        var _this = _super.call(this, brand, model, year) || this;
        _this.country = "USA";
        return _this;
    }
    Ford.prototype.getDescription = function () {
        console.log("\n\n            \u0410\u0432\u0442\u043E\u043C\u043E\u0431\u0456\u043B\u044C: ".concat(this.brand, " ").concat(this.model, "\n            \u0420\u0456\u043A \u0432\u0438\u043F\u0443\u0441\u043A\u0443: ").concat(this.getYear(), "\n            \u041A\u0440\u0430\u0457\u043D\u0430 \u0432\u0438\u0440\u043E\u0431\u043D\u0438\u043A: ").concat(this.country));
    };
    return Ford;
}(Car));
var Audi = /** @class */ (function (_super) {
    __extends(Audi, _super);
    function Audi(brand, model, year, isQuattro) {
        var _this = _super.call(this, brand, model, year) || this;
        _this.isQuattro = isQuattro;
        return _this;
    }
    Audi.prototype.getDescription = function () {
        console.log("\n\n            \u0410\u0432\u0442\u043E\u043C\u043E\u0431\u0456\u043B\u044C: ".concat(this.brand, " ").concat(this.model, "\n            \u0420\u0456\u043A \u0432\u0438\u043F\u0443\u0441\u043A\u0443: ").concat(this.getYear(), "\n            \u0413\u0443\u0430\u0442\u0442\u0440\u043E?: ").concat(this.isQuattro));
    };
    return Audi;
}(Car));
var mustang = new Ford('Ford', 'Mustang', 2022);
var a6 = new Audi('Audi', 'A6', 2021, true);
mustang.getDescription();
a6.getDescription();
