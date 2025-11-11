//Dto - data transfer object - объект, у которого нет понятия поля в виде объекта (типа объект в объекте). Кусок информации, который прилетает по сети
export type BookDto = {
    title: string,
    author: string,
    genre: string,
    year: number,
    quantity?: number //количество
}

export type Book = {
    id: string,
    title: string,
    author: string,
    genre: BookGenres,
    year: number,
    status: BookStatus,
    pickList: PickRecord[];
}

export enum BookGenres {
    CLASSIC = 'classic',
    DETECTIVE = 'detective',
    ROMANTIC = 'romantic',
    DYSTOPIA = 'dystopia',
    FANTASY = 'fantasy',
    KIDS = 'kids'
}

export enum BookStatus {
    IN_STOCK = 'in_stock',
    ON_HAND = 'on_hand',
    REMOVED = 'removed'
}

export type Reader = {
    readerId: number,
    reader: string,
    age?: number,
    books?: Book[]
}

export type PickRecord = Reader & {
    pickDate: string,
    returnDate: string | null
}