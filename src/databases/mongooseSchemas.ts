import mongoose from "mongoose";
import { v4 as uuidv4 } from 'uuid';
import {Book, BookGenres, BookStatus} from "../model/book.ts";
//2
const pickListSchema = new mongoose.Schema({
    readerId: {type: String, min: 100000000, max: 999999999, required: true},
    readerName: {type: String, required: true},
    pickDate: {type: String, required: true},
    returnDate: {type: String, default: null}

}, {
    _id: false
})
//1
const bookMongooseSchema = new mongoose.Schema({
    _id: {type: String, default: () => uuidv4(), unique: true}, //если _id не прислан - создает айдишник нашего образца
    title: {type: String, required: true},
    author: {type: String, required: true},
    year: {type: Number, min: 1900, max: 2050, required: true},
    genre: {type: String, enum: Object.values(BookGenres), required: true},
    status: {type: String, enum: Object.values(BookStatus), required: true},
    pickList: {type: [pickListSchema], default: []}
})

export const bookMongooseModel = mongoose.model<Book>('Book', bookMongooseSchema, 'book-collection');

const readerMongoSchema = new mongoose.Schema({
    _id:{type:Number, length: 9, required: true},
    username: {type:String, required: true},
    email: {type:String, required:true},
    birthDate: {type:String, required:true},
    passHash: {type:String, required:true},
    roles: {type:[String], required:true, default:'reader'}
});

export const ReaderModel = mongoose.model('Reader', readerMongoSchema, 'reader_collection');