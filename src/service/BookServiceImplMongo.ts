import {BookService} from "./BookService.ts";
import {BookDto, BookStatus} from "../model/book.ts";
import {BookModelMongo} from "../model/bookMongo.ts";
import {HttpError} from "../errorHandler/HttpError.ts";

class BookServiceImplMongo {

    async addBook(dto: BookDto) {
        const created = await BookModelMongo.create(dto);
        return created;
    }

    async getAllBooks() {
        return BookModelMongo.find();
    }

    async getBookByAuthor (author: string) {
        return BookModelMongo.find({author});
    }

    async removeBook(id: string) {
        return BookModelMongo.findOneAndDelete({id});
    }

    async pickBook(id: string, reader: string, readerId: number) {
        const book = await BookModelMongo.findOne({id});

        if (!book)
            throw new HttpError(404, `Book with id: ${id} not found`);
        if (!reader || !readerId)
            throw new HttpError(400, `Reader not found`);
        if (book.status === BookStatus.ON_HAND)
            throw new HttpError(400, `Book with id: ${id} is on hand`);

        const newPick = {reader, readerId, pickDate: new Date().toISOString(), returnDate: null};

        book.pickList.push(newPick);
        book.status = BookStatus.ON_HAND;

        await book.save();
    }

    async returnBook(id: string){
        const book = await BookModelMongo.findOne({ id }); // ⬅️ тут тоже findOne

        if (!book)
            throw new HttpError(404, `Book with id: ${id} not found`);
        if (book.status !== BookStatus.ON_HAND)
            throw new HttpError(400, `Book with id: ${id} is not on hand`);

        const lastPick = [...book.pickList]
            .reverse()
            .find(p => p.returnDate === null);

        if (!lastPick)
            throw new HttpError(400, `Book with id: ${id} has no active pick record`);

        lastPick.returnDate = new Date().toISOString();
        book.status = BookStatus.IN_STOCK;

        await book.save();
    }
}