export interface IIdentifiable {
    id: number;
}

export interface IBook extends IIdentifiable {
    title: string;
    author: string;
    year: number;
    isAvailable: boolean;
    borrowedByUserId?: number;
}

export class Book implements IBook {
    public isAvailable: boolean = true;
    public borrowedByUserId?: number;

    constructor(
        public id: number,
        public title: string,
        public author: string,
        public year: number
    ) {}
}

export interface IUser extends IIdentifiable {
    name: string;
    email: string;
    borrowedBooks: number[];
}

export class User implements IUser {
    public borrowedBooks: number[] = [];

    constructor(
        public id: number,
        public name: string,
        public email: string
    ) {}
}
