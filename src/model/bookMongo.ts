import mongoose, {Schema, model, Document} from "mongoose";
import { v4 as uuidv4 } from 'uuid';
import {Book, BookGenres, BookStatus, PickRecord} from "./book.ts";

export type BookDocument = Book & Document;

const readersSchema = new Schema({
    readerId: { type: Number, required: true },
    reader: { type: String, required: true },
    age: { type: Number, required: false },
    books:  { type: String, ref: "Book", required: false}
})

const PickRecordSchema = new Schema<PickRecord>({
    readerId: { type: Number, required: true },
    reader: { type: String, required: true },
    pickDate: { type: String, required: true },
    returnDate: { type: String, default: null },
});

const BookSchema = new Schema<BookDocument>({
    id: {type: String,
        default: uuidv4,
        required: true
    },
    title: { type: String, required: true },
    author: { type: String, required: true },

    genre: {
        type: String,
        enum: Object.values(BookGenres),
        required: true
    },

    year: { type: Number, required: true },

    status: {
        type: String,
        enum: Object.values(BookStatus),
        default: BookStatus.IN_STOCK
    },

    pickList: {
        type: [PickRecordSchema],
        default: []
    }
});

export const BookModelMongo = model<BookDocument>("Book", BookSchema, "books-collection");