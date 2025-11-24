import {Book, BookDto, BookGenres, BookStatus} from "../model/book.js";
import {HttpError} from "../errorHandler/HttpError.js";
import { v4 as uuidv4 } from 'uuid';
import {Reader, ReaderDto} from "../model/reader.ts";
import bcrypt from 'bcryptjs';

export function getGenre(genre: string) {

    const gen = Object.values(BookGenres).find(v => v === genre);  //те строчки, что маленькими буквами в ковычках
    if (!gen)
        throw new HttpError(400, `Incorrect genre: ${genre}`)
    return gen;
}

export const convertBookDtoToBook = (dto: BookDto): Book => { //принимаем дто, возвращаем обхект типа БУК
    return {
        author: dto.author,
        genre: getGenre(dto.genre),
        // id: Math.trunc(Math.random()*1000 + 1).toString(),
        id: uuidv4(), //generate uniq id with uuid
        pickList: [],
        status: BookStatus.IN_STOCK,
        title: dto.title,
        year: dto.year
    }
}

export const convertBookToDto = (book: Book): BookDto => {
    return {
        title: book.title,
        author: book.author,
        genre: book.genre,
        year: book.year
    }
}

export const convertReaderDtoToReader = (readerDto: ReaderDto) => {

    const salt = bcrypt.genSaltSync(10);

    const reader: Reader = {
        _id: readerDto.id,
        birthDate: readerDto.birthDate,
        email: readerDto.email,
        passHash: bcrypt.hashSync(readerDto.password, salt),
        username: readerDto.username
    }

    return reader;
}