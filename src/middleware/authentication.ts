import {AccountService} from "../service/AccountService.ts";
import {Response, Request, NextFunction} from "express";
import bcrypt from "bcryptjs";
import {HttpError} from "../errorHandler/HttpError.ts";
import {AuthRequest, Roles} from "../utils/libTypes.ts";

const BASIC = 'Basic ';

async function getBasicAuth(authHeader: string, service: AccountService, req: AuthRequest, res: Response) {
    console.log(authHeader);

    const auth = Buffer.from(authHeader.substring(BASIC.length), 'base64').toString('ascii');
    console.log(authHeader);

    const [id, password] = auth.split(':');
    try {
        const account = await service.getAccount(+id);
        if (bcrypt.compareSync(password, account.passHash)) {
            req.userId = account._id;
            req.userName = account.username;
            req.roles = [Roles.READER];

            console.log('Authenticated');
        } else {
            console.log('Not Authenticated');
        }
    } catch (e) {
        console.log('Here must be 403 Not Authorized')
        throw new HttpError(403, '');
    }
}

export const authenticate = (service: AccountService) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const authHeader = req.header('Authorization'); //получаем то что прилетело в хедере Авторизация
        if (authHeader)
            await getBasicAuth(authHeader, service, req, res);
        next();
    }
}

export const skipRoutes = (skipRoutes: string[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {

        const route = req.method + req.path;
        console.log(route);

        if (!req.userId && !skipRoutes.includes(route))
            throw new HttpError(401, 'skipRoutes throw this error');
        next();
    }
}

export const allowRoles = (...allowed: Roles[]) =>
    (req: AuthRequest, res: Response, next: NextFunction) => {
    const roles = req.roles || [];
        const ok = roles.some(r => allowed.includes(r));
        if (!ok) throw new HttpError(403, 'You are not allowed to do this action // Error from allowRoles middleware');
        next();
}
