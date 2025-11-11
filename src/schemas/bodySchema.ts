import {BookGenres, BookStatus, PickRecord} from "../model/book.js";
import Joi from "joi";

export const bodySchema = Joi.object({
    id: Joi.string().min(1).required(),
    title: Joi.string().min(1).required(),
    author: Joi.string().min(1).required(),
    genre: Joi.string().valid(...Object.values(BookGenres)).required(),
    year: Joi.number().min(1000).max(new Date().getFullYear()).required(),
    status: Joi.string().valid(...Object.values(BookStatus)).required(),
    pickList: Joi.array().items(Joi.string().min(1).required()).required()
});