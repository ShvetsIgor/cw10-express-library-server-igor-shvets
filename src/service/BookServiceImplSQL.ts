import {BookService} from "./BookService.ts";
import {Book, BookStatus, PickRecord} from "../model/book.ts";
import {pool} from "../configurations/appConfig.ts";
import {HttpError} from "../errorHandler/HttpError.ts";

/*
pool.query => [
  rows,         [0] -> raws from table
  fields        [1] → fields and metadata of table (title, varchar/int... etc)
]
 */

/* ======================== TABLES =============================
create table readers (
reader_id int unsigned not null auto_increment,
reader_name varchar(30) not null default 'Default Name',
primary key (reader_id)
);

create table books_readers (
book_id varchar(36) not null,
reader_id int unsigned not null,
reader_name varchar(36) not null,
pick_date date not null,
return_date date default null,
primary key (book_id, reader_id, pick_date),
foreign key (book_id) REFERENCES books(id)
	on delete CASCADE
	on update CASCADE
);
 */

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

            if (!map[row.id]) {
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

        const [findBook] = await pool.query('SELECT status FROM books WHERE id = ?', [id]);
        const [book] = findBook as Book[];
        if (!book) throw new HttpError(404, `Book with id: ${id} not found`);

        if (book.status === 'on_hand')
            throw new HttpError(400, `Book with id: ${id} is on hand`);
        if (book.status === 'removed')
            throw new HttpError(400, `Book with id: ${id} is marked as "removed"`)

        const [changeStatus] = await pool.query(
            'UPDATE books SET status = "on_hand" WHERE id = ?',
                [id]);
        if (!changeStatus) throw new HttpError(400, "Can't change book status");

        const [insertPick] = await pool.query(
            'INSERT INTO books_readers (book_id, reader_id, reader_name, pick_date, return_date) VALUES (?, ?, ?, CURRENT_DATE, NULL)',
                [id, readerId, readerName]);

    }

    async removeBook(id: string): Promise<Book> {

        const [raws] = await pool.query('SELECT * FROM books WHERE id = ?', [id]);
        const [book] = raws as Book[];

        if (!book)
            throw new HttpError(404, `Book with id: ${id} not found`);

        if(book.status === 'on_hand')
            throw new HttpError(400, `Book with id: ${id} is on hand`);

        await pool.query('UPDATE books SET status = ? WHERE id = ?', [BookStatus.REMOVED ,id])

        return {...book, status: BookStatus.REMOVED};
    }

    async returnBook(id: string): Promise<void> {

        const [book] = await pool.query('UPDATE books SET status = "in_stock" WHERE id = ?', [id]);
        if (!book) throw new HttpError(400, "Can't change book status");

        const [returnStatus] = await pool.query('UPDATE books_readers SET return_date = CURRENT_DATE WHERE book_id = ? AND return_date IS NULL', [id]);

    }

}

export const bookServiceSQL = new BookServiceImplSQL();