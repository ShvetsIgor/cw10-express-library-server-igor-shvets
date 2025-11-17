import express from "express";
import {bookController} from "../controllers/BookController.js";
import {bodyValidator} from "../middleware/bodyValidator.ts";
import {bookJoiSchema, readerJoiSchema} from "../schemas/joiSchemas.ts";

export const bookRouter = express.Router();

bookRouter.get('/', bookController.getAllBooks); //bookRouter.get('/', bookController.getAllBooks.bind(bookController); = bind дает this, строго привязывет к функции в скобках
bookRouter.post('/', bodyValidator(bookJoiSchema),bookController.addBook); // (req, res) => {bookController.addBook(req, res)} = так пишем, чтобы контекст не терять, либо рефернс как сделано
bookRouter.get('/byAuthor', bookController.getBookByAuthor); // (req, res) => {bookController.getBookByAuthor(req, res)}
bookRouter.delete('/books/:id', bookController.removeBook); // (req, res) => {bookController.removeBook(req, res)}
bookRouter.patch('/books/return/:id', bookController.returnBook); // (req, res) => {bookController.returnBook(req, res)}
bookRouter.patch('/books/pick/:id', bodyValidator(readerJoiSchema),bookController.pickBook) // (req, res) => {bookController.pickBook(req, res)}