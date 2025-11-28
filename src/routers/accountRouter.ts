import express from "express";
import {accountController} from "../controllers/AccountController.ts";
import {bodyValidator} from "../middleware/bodyValidator.ts";
import {
    ChangePassDtoJoiSchema,
    ReaderDtoJoiSchema,
    UpdateAccountJoiSchema,
    updateRolesSchema
} from "../utils/joiSchemas.ts";
import {Roles} from "../utils/libTypes.ts";
import {allowRoles} from "../middleware/authentication.ts";

export const accountRouter = express.Router();

const controller = accountController;

accountRouter.post('/', bodyValidator(ReaderDtoJoiSchema), controller.createAccount);

// accountRouter.get('/byId', controller.getAccountById);
// accountRouter.get('/byId', async (req: AuthRequest, res) => {
//     const roles = req.roles;
//     if (!roles?.includes(Roles.READER))
//         throw new HttpError(403, '');
//     await controller.getAccountById(req, res);
// });
accountRouter.get('/byId', allowRoles(Roles.READER), controller.getAccountById);

// accountRouter.delete('/', async (req: AuthRequest, res) => {
//     const roles = req.roles;
//     if (!roles?.includes(Roles.ADMIN) && !roles?.includes(Roles.READER))
//         throw new HttpError(403, 'You are not allowed to delete account // error from accountRouter');
//     await controller.removeAccount(req, res)
// });
accountRouter.delete('/', allowRoles(Roles.ADMIN, Roles.READER), controller.removeAccount);

// accountRouter.patch('/password', bodyValidator(ChangePassDtoJoiSchema), async (req: AuthRequest, res) => {
//     const roles = req.roles;
//     if (!roles?.includes(Roles.READER))
//         throw new HttpError(403, 'You are not allowed to change password // error from accountRouter');
//     await controller.changePassword(req, res)
// });
accountRouter.patch('/password', bodyValidator(ChangePassDtoJoiSchema), allowRoles(Roles.READER), controller.changePassword);
accountRouter.patch('/update', bodyValidator(UpdateAccountJoiSchema), allowRoles(Roles.READER),controller.editAccount);
accountRouter.patch('/roles',  bodyValidator(updateRolesSchema), allowRoles(Roles.ADMIN) ,controller.changeRolesInAccount);