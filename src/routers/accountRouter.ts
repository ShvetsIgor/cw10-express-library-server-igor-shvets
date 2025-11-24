import express from "express";
import {accountController} from "../controllers/AccountController.ts";

export const accountRouter = express.Router();

const controller = accountController;

accountRouter.post('/', controller.createReader); //ToDo bodyValidator/Schema
accountRouter.get('/byId', controller.getAccountById);
accountRouter.delete('/', controller.removeAccount);
accountRouter.patch('/password', controller.changePassword); //ToDo bodyValidator/Schema
accountRouter.patch('/update', controller.editAccount) //ToDo bodyValidator/Schema
