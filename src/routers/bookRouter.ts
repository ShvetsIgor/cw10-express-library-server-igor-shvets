import express from "express";
import {bookController} from "../controllers/BookController.js";

export const bookRouter = express.Router();

bookRouter.get('/', bookController.getAllBooks);
bookRouter.post('/', bookController.addBook); // (req, res) => {bookController.addBook(req, res)}
bookRouter.get('/byAuthor', bookController.getBookByAuthor);
bookRouter.delete('/books/:id', bookController.removeBook);
bookRouter.patch('/books/return/:id', bookController.returnBook);
bookRouter.patch('/books/pick/:id', bookController.pickBook)