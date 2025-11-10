
export class HttpError extends Error {

    constructor(public status: number, public message: string) {
        super(message); //передаем в суперкласс родителя класса Error
    }


}