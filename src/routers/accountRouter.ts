import express from "express";
import {accountController} from "../controllers/AccountController.ts";
import {bodyValidator} from "../middleware/bodyValidator.ts";
import {ChangePassDtoJoiSchema, ReaderDtoJoiSchema, UpdateAccountJoiSchema} from "../utils/joiSchemas.ts";
import {AuthRequest, Roles} from "../utils/libTypes.ts";
import {HttpError} from "../errorHandler/HttpError.ts";

export const accountRouter = express.Router();

const controller = accountController;

accountRouter.post('/', bodyValidator(ReaderDtoJoiSchema), controller.createAccount); //Todo bodyValidator/Schema
// accountRouter.get('/byId', controller.getAccountById);
accountRouter.get('/byId', (async (req: AuthRequest, res) => {
    const roles = req.roles;
    if (!req.roles?.includes(Roles.READER))
        throw new HttpError(403, '');
    await controller.getAccountById(req, res);
}) ,controller.getAccountById);
accountRouter.delete('/', controller.removeAccount);
accountRouter.patch('/password',bodyValidator(ChangePassDtoJoiSchema), controller.changePassword);//Todo bodyValidator/Schema
accountRouter.patch('/update',bodyValidator(UpdateAccountJoiSchema), controller.editAccount); //Todo bodyValidator/Schema