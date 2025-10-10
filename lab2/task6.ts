interface LibraryItem {
    name: string;
    author: string;
    isBorrowed: boolean;
    borrow(): void;
}

class Book implements LibraryItem {
    isBorrowed: boolean = false;

    constructor(public name: string, public author: string, public pageCount: number) {}

    borrow() {
        if (!this.isBorrowed) {
            this.isBorrowed = true;
            console.log(`Книгу "${this.name}" взято`);
        } else {
            console.log(`Книга "${this.name}" вже взята`)
        }
    }
}

class Magazine implements LibraryItem {
    isBorrowed: boolean = false;

    constructor(public name: string, public author: string, public issueNumber: number) {}

    borrow() {
        if (!this.isBorrowed) {
            this.isBorrowed = true;
            console.log(`Журнал "${this.name}" взято`);
        } else {
            console.log(`Журнал "${this.name}" вже взято.`);
        }
    }
}

class DVD implements LibraryItem {
    isBorrowed: boolean = false;

    constructor(public name: string, public author: string, public duration: number) {}

    borrow() {
        if (!this.isBorrowed) {
            this.isBorrowed = true;
            console.log(`DVD "${this.name}" взято`);
        } else {
            console.log(`DVD "${this.name}" вже взято.`);
        }
    }
}

class Library {
    private items: LibraryItem[] = [];

    addItem(item: LibraryItem) {
        this.items.push(item);
        console.log(`${item} додано до бібліотеки`);
    }

    findItemByName(name: string) {
        return this.items.find((item) => item.name === name);
    }

    listAvailableItems(): void {
        console.log("\n--- Доступні елементи в бібліотеці ---");
        const availableItems = this.items.filter(item => !item.isBorrowed);
        if (availableItems.length === 0) {
            console.log("Наразі доступних елементів немає.");
        } else {
            availableItems.forEach(item => console.log(`- ${item.name}
             (Автор: ${item.author})`));
        }
        console.log("---------------------------------------");
    }
}

const myLibrary = new Library();

myLibrary.addItem(new Book("Кобзар", "Тарас Шевченко", 720));
myLibrary.addItem(new Magazine("Vogue", "Condé Nast", 345));
myLibrary.addItem(new DVD("Тіні забутих предків", "Сергій Параджанов", 92));

myLibrary.listAvailableItems();

const bookToBorrow = myLibrary.findItemByName("Кобзар");
if (bookToBorrow) {
    bookToBorrow.borrow();
}


myLibrary.listAvailableItems();