import {BookService} from "./BookService.ts";
import {Book, PickRecord} from "../model/book.ts";
import {pool} from "../configurations/appConfig.ts";
import {HttpError} from "../errorHandler/HttpError.ts";

export class BookServiceImplSQL implements BookService{

    async addBook(book: Book): Promise<void> {

        const result = await pool.query('INSERT INTO books VALUES(?,?,?,?,?,?)', [book.id, book.title, book.author, book.genre, book.status, book.year]);

        if (!result)
            throw new HttpError(400, "Can't write book to DB")

        return Promise.resolve();
    }

    async getAllBooks(): Promise<Book[]> {

        const [rows] = await pool.query(
            `SELECT b.id, b.title, b.author, b.genre, b.year, b.status,
            br.reader_id, br.reader_name, br.pick_date, br.return_date
         FROM books b LEFT JOIN books_readers br ON b.id = br.book_id`
        );

        const map: Record<string, Book> = {}; //empty object

        for (const row of rows as any[]) {

            if (!map[row.id]) {             //проверяем, и создаем книгу только 1 раз
                map[row.id] = {
                    id: row.id,
                    title: row.title,
                    author: row.author,
                    genre: row.genre,
                    year: row.year,
                    status: row.status,
                    pickList: []
                };
            }

            if (row.reader_id) {
                map[row.id].pickList.push({
                    readerId: row.reader_id,
                    readerName: row.reader_name,
                    pickDate: row.pick_date?.toISOString().slice(0, 10) ?? null,
                    returnDate: row.return_date?.toISOString().slice(0, 10) ?? null
                });
            }
        }

        return Object.values(map);
    }

    async getBookByAuthor(author: string): Promise<Book[]> {

        const [res] = await pool.query('SELECT * FROM books WHERE author = ?', [author]);
        if (!res) throw new HttpError(404, `No books found with author: ${author}`);

        return res as Book[];
    }

    async pickBook(id: string, readerName: string, readerId: number): Promise<void> {

        const [changeStatus] = await pool.query(
            'UPDATE books SET status = "on_hand" WHERE id = ?',
                [id]);
        if (!changeStatus) throw new HttpError(400, "Can't change book status");

        const [insertPick] = await pool.query(
            'INSERT INTO books_readers (book_id, reader_id, reader_name, pick_date, return_date) VALUES (?, ?, ?, CURRENT_DATE, NULL)',
                [id, readerId, readerName]);

    }

    removeBook(id: string): Promise<Book> {
        throw "";
    }

    async returnBook(id: string): Promise<void> {

        const [book] = await pool.query('UPDATE books SET status = "in_stock" WHERE id = ?', [id]);
        if (!book) throw new HttpError(400, "Can't change book status");

        const [returnStatus] = await pool.query('UPDATE books_readers SET return_date = CURRENT_DATE WHERE book_id = ? AND return_date IS NULL', [id]);

    }

}

export const bookServiceSQL = new BookServiceImplSQL();