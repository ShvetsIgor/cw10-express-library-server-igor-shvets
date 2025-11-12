import {BookGenres, BookStatus, PickRecord} from "../model/book.js";
import Joi from "joi";

export const bodyDtoSchema = Joi.object({
    title: Joi.string().min(1).required(),
    author: Joi.string().min(1).required(),
    genre: Joi.string().valid(...Object.values(BookGenres)).required(),
    year: Joi.number().min(1000).max(new Date().getFullYear()).required(),
    quantity: Joi.number().min(0).optional(),
});