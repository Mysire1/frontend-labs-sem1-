import { Book, User, IBook, IUser } from './models';
import { Library } from './library';

export class LibraryService {
    private bookLibrary = new Library<IBook>();
    private userLibrary = new Library<IUser>();

    constructor() {}

    addBook(book: IBook): void {
        this.bookLibrary.add(book);
    }

    findBook(bookId: number): IBook | undefined {
        return this.bookLibrary.find(bookId);
    }

    getAllBooks(): IBook[] {
        return this.bookLibrary.getAll();
    }

    loadBooks(books: IBook[]): void {
        this.bookLibrary.load(books);
    }

    addUser(user: IUser): void {
        this.userLibrary.add(user);
    }

    findUser(userId: number): IUser | undefined {
        return this.userLibrary.find(userId);
    }

    getAllUsers(): IUser[] {
        return this.userLibrary.getAll();
    }

    loadUsers(users: IUser[]): void {
        this.userLibrary.load(users);
    }

    borrowBook(
        bookId: number,
        userId: number
    ): { success: boolean; message: string } {
        const book = this.findBook(bookId);
        const user = this.findUser(userId);

        if (!book) {
            return { success: false, message: 'Book not found.' };
        }

        if (!user) {
            return {
                success: false,
                message: `User with ID ${userId} not found.`,
            };
        }

        if (!book.isAvailable) {
            return {
                success: false,
                message: 'This book is already borrowed.',
            };
        }

        if (user.borrowedBooks.length >= 3) {
            return {
                success: false,
                message: 'User cannot borrow more than 3 books.',
            };
        }

        book.isAvailable = false;
        book.borrowedByUserId = userId;
        user.borrowedBooks.push(bookId);

        return {
            success: true,
            message: `Book "${book.title}" successfully borrowed by ${user.name}.`,
        };
    }

    returnBook(bookId: number): { success: boolean; message: string } {
        const book = this.findBook(bookId);

        if (!book) {
            return { success: false, message: 'Book not found.' };
        }

        if (book.isAvailable || !book.borrowedByUserId) {
            return { success: false, message: 'This book was not borrowed.' };
        }

        const user = this.findUser(book.borrowedByUserId);

        if (user) {
            user.borrowedBooks = user.borrowedBooks.filter(
                (id) => id !== bookId
            );
        }

        book.isAvailable = true;
        delete book.borrowedByUserId;

        return {
            success: true,
            message: `Book "${book.title}" has been successfully returned.`,
        };
    }
}
