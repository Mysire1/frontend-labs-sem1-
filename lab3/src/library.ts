import { IIdentifiable } from './models.ts';

export class Library<T extends IIdentifiable> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    remove(id: number): boolean {
        const initialLength = this.items.length;
        this.items = this.items.filter((item) => item.id !== id);
        return this.items.length < initialLength;
    }

    find(id: number): T | undefined {
        return this.items.find((item) => item.id === id);
    }

    getAll(): T[] {
        return [...this.items];
    }

    load(items: T[]): void {
        this.items = items;
    }
}
