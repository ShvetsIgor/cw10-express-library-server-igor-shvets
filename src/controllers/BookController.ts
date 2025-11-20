import {BookService} from "../service/BookService.js";
// import {bookServiceEmbedded} from "../service/BookServiceImplEmbedded.js";
import { Request, Response} from "express";
import {Book, BookDto} from "../model/book.js";
import {convertBookDtoToBook, convertBookToDto} from "../utils/tools.js";
// import {bookDtoSchema} from "../schemas/bookDtoSchema.js";
// import {HttpError} from "../errorHandler/HttpError.js";
// import {bookServiceMongo} from "../service/BookServiceImplMongo.ts";
import {bookServiceSQL} from "../service/BookServiceImplSQL.ts";
// import {pickBookSchema} from "../schemas/pickBookSchema.ts";

// то что не меняется (айди например) - парамс
//то, что меняется, - бади
//фильтрация - квери


export class BookController {

    // private service: BookService = bookServiceEmbedded;
    // private service: BookService = bookServiceMongo;
    private service: BookService = bookServiceSQL;

    addBook = async (req: Request, res: Response) => {
        const dto = req.body as BookDto;
        // const {error} = bookDtoSchema.validate(req.body);
        //
        // if (error) {
        //     throw new HttpError(400, error.message);
        // }

        const book: Book = convertBookDtoToBook(dto);
        const result = await this.service.addBook(book); //резалт не проверяем, если эта строчка отработала, то ок, если нет - сам сервис кинет ошибку
        res.status(201).json(result);
    }

    getAllBooks = async (req: Request, res: Response) => {
        const result = await this.service.getAllBooks();
        res.json(result);
    }

    getBookByAuthor = async (req: Request, res: Response) => {
        const author = req.query.author as string;
        const result = await this.service.getBookByAuthor(author);
        const resultDto = result.map(item => convertBookToDto(item));
        res.json(resultDto);
    }

    pickBook = async (req: Request, res: Response) => {
        const {id} = req.params;
        const {readerName, readerId} = req.body;

        // const {error} = pickBookSchema.validate(req.body);
        // if (error) {
        //     throw new HttpError(400, error.message);
        // }

        const result = await this.service.pickBook(id, readerName, readerId);
        res.send(`Book with id ${id} has been picked by ${readerName}`);
    }

    removeBook = async (req: Request, res: Response) => {
        const {id} = req.params;                                               //DELETE/PUT конкретного объекта через params (/books/:id)
        const result = await this.service.removeBook(id);
        const resultDto = convertBookToDto(result);
        res.json(resultDto);
    }

    returnBook = async (req: Request, res: Response) => {
        const id = req.params.id;
        // const {reader} = req.body as {reader: string}; ToDo
        const result = await this.service.returnBook(id);
        res.send(`Book with id ${id} has been returned`); //add from {reader}
    }

}

export const bookController = new BookController();