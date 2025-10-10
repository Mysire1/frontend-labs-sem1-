// import all modules here
import { Book, User, IBook, IUser } from './models';
import { LibraryService } from './services.ts';
import { Validation } from './validation';
import { Storage } from './storage';
import { Modal } from './modal';

// etc.

class App {
    private libraryService = new LibraryService();

    private bookListEl: HTMLElement;
    private userListEl: HTMLElement;
    private addBookForm: HTMLFormElement;
    private addUserForm: HTMLFormElement;

    constructor() {
        this.bookListEl = document.getElementById('book-list')!;
        this.userListEl = document.getElementById('user-list')!;
        this.addBookForm = document.getElementById(
            'add-book-form'
        ) as HTMLFormElement;
        this.addUserForm = document.getElementById(
            'add-user-form'
        ) as HTMLFormElement;

        Modal.init('modal-container');

        this.loadDataFromStorage();
        this.configureEventListeners();
        this.render();
    }

    private configureEventListeners(): void {
        this.addBookForm.addEventListener(
            'submit',
            this.handleAddBook.bind(this)
        );
        this.addUserForm.addEventListener(
            'submit',
            this.handleAddUser.bind(this)
        );

        this.bookListEl.addEventListener(
            'click',
            this.handleBookAction.bind(this)
        );
    }

    private handleAddBook(event: SubmitEvent): void {
        event.preventDefault();
        const titleInput = document.getElementById(
            'book-title'
        ) as HTMLInputElement;
        const authorInput = document.getElementById(
            'book-author'
        ) as HTMLInputElement;
        const yearInput = document.getElementById(
            'book-year'
        ) as HTMLInputElement;

        if (
            !Validation.isNotEmpty(titleInput.value) ||
            !Validation.isNotEmpty(authorInput.value) ||
            !Validation.isValidYear(yearInput.value)
        ) {
            Modal.alert(
                'Помилка валідації',
                'Будь ласка, заповніть усі поля коректно. Рік має бути у форматі чотирьох цифр.'
            );
            return;
        }

        const newBook = new Book(
            Date.now(),
            titleInput.value,
            authorInput.value,
            parseInt(yearInput.value, 10)
        );
        this.libraryService.addBook(newBook);

        this.saveAndRender();
        this.addBookForm.reset();
    }

    private handleAddUser(event: SubmitEvent): void {
        event.preventDefault();
        const nameInput = document.getElementById(
            'user-name'
        ) as HTMLInputElement;
        const emailInput = document.getElementById(
            'user-email'
        ) as HTMLInputElement;

        if (
            !Validation.isNotEmpty(nameInput.value) ||
            !Validation.isNotEmpty(emailInput.value)
        ) {
            Modal.alert(
                'Помилка валідації',
                "Ім'я та Email є обов'язковими полями."
            );
            return;
        }

        const newUser = new User(Date.now(), nameInput.value, emailInput.value);
        this.libraryService.addUser(newUser);

        this.saveAndRender();
        this.addUserForm.reset();
    }

    private async handleBookAction(event: MouseEvent): Promise<void> {
        const target = event.target as HTMLElement;
        if (target.tagName !== 'BUTTON') return;

        const action = target.dataset.action;
        const bookId = parseInt(target.dataset.id!, 10);

        if (action === 'borrow') {
            const userId = await Modal.promptUserID();
            if (userId === null) return;

            const result = this.libraryService.borrowBook(bookId, userId);
            if (result.success) {
                this.saveAndRender();
            }
            Modal.alert(result.success ? 'Успіх!' : 'Помилка', result.message);
        }

        if (action === 'return') {
            const result = this.libraryService.returnBook(bookId);
            if (result.success) {
                this.saveAndRender();
            }
            Modal.alert(result.success ? 'Успіх!' : 'Помилка', result.message);
        }
    }

    private render(): void {
        this.renderBooks();
        this.renderUsers();
    }

    private renderBooks(): void {
        this.bookListEl.innerHTML = '';
        const books = this.libraryService.getAllBooks();
        books.forEach((book) => {
            const user = book.borrowedByUserId
                ? this.libraryService.findUser(book.borrowedByUserId)
                : null;
            const statusBadge = user
                ? `<span class="badge bg-secondary ms-2">Позичено: ${user.name}</span>`
                : '';
            const buttonHtml = book.isAvailable
                ? `<button class="btn btn-primary btn-sm" data-action="borrow" data-id="${book.id}">Позичити</button>`
                : `<button class="btn btn-warning btn-sm" data-action="return" data-id="${book.id}">Повернути</button>`;

            const li = document.createElement('li');
            li.className =
                'list-group-item d-flex justify-content-between align-items-center';
            li.innerHTML = `
                <div>
                    ${book.title} - ${book.author} (${book.year})
                    ${statusBadge}
                </div>
                ${buttonHtml}
            `;
            this.bookListEl.appendChild(li);
        });
    }

    private renderUsers(): void {
        this.userListEl.innerHTML = '';
        const users = this.libraryService.getAllUsers();
        users.forEach((user) => {
            const li = document.createElement('li');
            li.className = 'list-group-item';
            li.textContent = `${user.id} — ${user.name} (${user.email}) | Книг на руках: ${user.borrowedBooks.length}`;
            this.userListEl.appendChild(li);
        });
    }

    private saveAndRender(): void {
        Storage.save('books', this.libraryService.getAllBooks());
        Storage.save('users', this.libraryService.getAllUsers());
        this.render();
    }

    private loadDataFromStorage(): void {
        const books = Storage.get<IBook[]>('books');
        const users = Storage.get<IUser[]>('users');

        if (books) {
            this.libraryService.loadBooks(
                books.map((b) => Object.assign(new Book(0, '', '', 0), b))
            );
        }
        if (users) {
            this.libraryService.loadUsers(
                users.map((u) => Object.assign(new User(0, '', ''), u))
            );
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});
