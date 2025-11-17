import {BookService} from "./BookService.ts";
import {Book, BookGenres, BookStatus, PickRecord} from "../model/book.ts";
import {HttpError} from "../errorHandler/HttpError.js";


class BookServiceImplEmbedded implements BookService {

    private books: Book[] = [
        {
            id: "1",
            title: "1984",
            author: "George Orwell",
            genre: BookGenres.DYSTOPIA,
            year: 1949,
            status: BookStatus.IN_STOCK,
            pickList: []
        },
        {
            id: "2",
            title: "The Hobbit",
            author: "J.R.R. Tolkien",
            genre: BookGenres.FANTASY,
            year: 1937,
            status: BookStatus.IN_STOCK,
            pickList: []
        },
        {
            id: "3",
            title: "To Kill a Mockingbird",
            author: "Harper Lee",
            genre: BookGenres.ROMANTIC,
            year: 1960,
            status: BookStatus.IN_STOCK,
            pickList: []
        }
    ];

    addBook(book: Book): Promise<void> {
        if (this.books.find(item => item.id === book.id))
            throw new HttpError(409, `Book with id: ${book.id} already exists`)

        this.books.push(book);
        return Promise.resolve();
    }

    getAllBooks(): Promise<Book[]> {
        return Promise.resolve([...this.books]); //возвращаем копию массива
    }

    getBookByAuthor(author: string): Promise<Book[]> {
        const result = this.books.find(item => item.author === author);
        if (!result)
            throw new HttpError(404, `Book with author: ${author} not found`); // ???
        return Promise.resolve([result]);
    }

    pickBook(id: string, reader: string, readerId: number): Promise<void> {
        const book = this.books.find(item => item.id === id);
        const readerRecord = {reader, readerId};

        if (!book)
            throw new HttpError(404, `Book with id: ${id} not found`);
        if (!reader || !readerId)
            throw new HttpError(400, `Reader not found`);
        if (book.status === BookStatus.ON_HAND)
            throw new HttpError(400, `Book with id: ${id} is on hand`);

        const newPick = {
            readerName: reader,
            readerId: readerId,
            pickDate: new Date().toISOString(),
            returnDate: null
        }
        book.pickList.push(newPick);

        book.status = BookStatus.ON_HAND;
        return Promise.resolve();
    }

    removeBook(id: string): Promise<Book> {
        const book = this.books.findIndex(item => item.id === id);

        if (book === -1)
            throw new HttpError(404, `Book with id: ${id} not found`);
        const result = this.books.splice(book, 1)[0];
        return Promise.resolve(result);
    }

    returnBook(id: string): Promise<void> {
        const book = this.books.find(item => item.id === id);

        if (!book)
            throw new HttpError(404, `Book with id: ${id} not found`);
        if (book.status !== BookStatus.ON_HAND)
            throw new HttpError(400, `Book with id: ${id} is not on hand`);

        const lastPick = book.pickList.slice().reverse().find((item => item.returnDate === null))!;
        lastPick.returnDate = new Date().toISOString();

        book.status = BookStatus.IN_STOCK;
        return Promise.resolve();
    }

}

export const bookServiceEmbedded = new BookServiceImplEmbedded();