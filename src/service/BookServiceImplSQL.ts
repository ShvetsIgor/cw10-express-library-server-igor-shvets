import {BookService} from "./BookService.ts";
import {Book} from "../model/book.ts";
import {pool} from "../configurations/appConfig.ts";
import {HttpError} from "../errorHandler/HttpError.ts";

export class BookServiceImplSQL implements BookService{

    async addBook(book: Book): Promise<void> {

        const result = await pool.query('INSERT INTO books VALUES(?,?,?,?,?,?)', [book.id, book.title, book.author, book.genre, book.status, book.year])

        if (!result)
            throw new HttpError(400, "Can't write book to DB")

        return Promise.resolve(undefined);
    }

    getAllBooks(): Promise<Book[]> {
        return Promise.resolve([]);
    }

    getBookByAuthor(author: string): Promise<Book[]> {
        return Promise.resolve([]);
    }

    pickBook(id: string, reader: string, readerId: number): Promise<void> {
        return Promise.resolve(undefined);
    }

    removeBook(id: string): Promise<Book> {
        throw "";
    }

    returnBook(id: string): Promise<void> {
        return Promise.resolve(undefined);
    }

}

export const bookServiceSQL = new BookServiceImplSQL();