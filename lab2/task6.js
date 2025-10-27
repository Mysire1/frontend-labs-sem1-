var Book = /** @class */ (function () {
    function Book(name, author, pageCount) {
        this.name = name;
        this.author = author;
        this.pageCount = pageCount;
        this.isBorrowed = false;
    }
    Book.prototype.borrow = function () {
        if (!this.isBorrowed) {
            this.isBorrowed = true;
            console.log("\u041A\u043D\u0438\u0433\u0443 \"".concat(this.name, "\" \u0432\u0437\u044F\u0442\u043E"));
        }
        else {
            console.log("\u041A\u043D\u0438\u0433\u0430 \"".concat(this.name, "\" \u0432\u0436\u0435 \u0432\u0437\u044F\u0442\u0430"));
        }
    };
    return Book;
}());
var Magazine = /** @class */ (function () {
    function Magazine(name, author, issueNumber) {
        this.name = name;
        this.author = author;
        this.issueNumber = issueNumber;
        this.isBorrowed = false;
    }
    Magazine.prototype.borrow = function () {
        if (!this.isBorrowed) {
            this.isBorrowed = true;
            console.log("\u0416\u0443\u0440\u043D\u0430\u043B \"".concat(this.name, "\" \u0432\u0437\u044F\u0442\u043E"));
        }
        else {
            console.log("\u0416\u0443\u0440\u043D\u0430\u043B \"".concat(this.name, "\" \u0432\u0436\u0435 \u0432\u0437\u044F\u0442\u043E."));
        }
    };
    return Magazine;
}());
var DVD = /** @class */ (function () {
    function DVD(name, author, duration) {
        this.name = name;
        this.author = author;
        this.duration = duration;
        this.isBorrowed = false;
    }
    DVD.prototype.borrow = function () {
        if (!this.isBorrowed) {
            this.isBorrowed = true;
            console.log("DVD \"".concat(this.name, "\" \u0432\u0437\u044F\u0442\u043E"));
        }
        else {
            console.log("DVD \"".concat(this.name, "\" \u0432\u0436\u0435 \u0432\u0437\u044F\u0442\u043E."));
        }
    };
    return DVD;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.items = [];
    }
    Library.prototype.addItem = function (item) {
        this.items.push(item);
        console.log("".concat(item, " \u0434\u043E\u0434\u0430\u043D\u043E \u0434\u043E \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438"));
    };
    Library.prototype.findItemByName = function (name) {
        return this.items.find(function (item) { return item.name === name; });
    };
    Library.prototype.listAvailableItems = function () {
        console.log("\n--- Доступні елементи в бібліотеці ---");
        var availableItems = this.items.filter(function (item) { return !item.isBorrowed; });
        if (availableItems.length === 0) {
            console.log("Наразі доступних елементів немає.");
        }
        else {
            availableItems.forEach(function (item) { return console.log("- ".concat(item.name, "\n             (\u0410\u0432\u0442\u043E\u0440: ").concat(item.author, ")")); });
        }
        console.log("---------------------------------------");
    };
    return Library;
}());
var myLibrary = new Library();
myLibrary.addItem(new Book("Кобзар", "Тарас Шевченко", 720));
myLibrary.addItem(new Magazine("Vogue", "Condé Nast", 345));
myLibrary.addItem(new DVD("Тіні забутих предків", "Сергій Параджанов", 92));
myLibrary.listAvailableItems();
var bookToBorrow = myLibrary.findItemByName("Кобзар");
if (bookToBorrow) {
    bookToBorrow.borrow();
}
myLibrary.listAvailableItems();
