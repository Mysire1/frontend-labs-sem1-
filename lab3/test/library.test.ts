import { expect } from 'chai';
import { Library } from '../src/library.ts';
import { Book, IBook } from '../src/models.ts';

describe('Library', () => {
    let library: Library<IBook>;
    const book1 = new Book(1, 'The Hobbit', 'J.R.R. Tolkien', 1937);
    const book2 = new Book(2, '1984', 'George Orwell', 1949);

    beforeEach(() => {
        library = new Library<IBook>();
    });

    it('should correctly add a new item', () => {
        library.add(book1);
        const items = library.getAll();
        expect(items).to.have.lengthOf(1);
        expect(items[0].title).to.equal('The Hobbit');
    });

    it('should find an item by its ID', () => {
        library.add(book1);
        library.add(book2);
        const found = library.find(2);
        expect(found).to.not.be.undefined;
        expect(found?.author).to.equal('George Orwell');
    });

    it('should return undefined when searching for a non-existent item', () => {
        library.add(book1);
        const found = library.find(999);
        expect(found).to.be.undefined;
    });

})