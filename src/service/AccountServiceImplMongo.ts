import {AccountService} from "./AccountService.js";
import {Reader, ReaderDto, UpdateReaderDto} from "../model/reader.js";
import bcrypt from "bcryptjs";
import {HttpError} from "../errorHandler/HttpError.js";
import {ReaderModel} from "../databases/mongooseSchemas.js";
import {convertReaderDtoToReader} from "../utils/tools.ts";
import {Roles} from "../utils/libTypes.ts";

class AccountServiceImplMongo implements AccountService{

    async changePassword(id: number, newPassword: string): Promise<void> {
        console.log(id, newPassword)
        const account = await ReaderModel.findById(id);
        if (!account) throw new HttpError(404, "Account not found");
        if (account.roles.includes('admin'))
            throw new HttpError(403, 'You cant change password of admin account');
        const newHash = bcrypt.hashSync(newPassword, 10);
        account.passHash = newHash;
        await account.save();

    }

    async createAccount(dto: ReaderDto): Promise<void> {
        const reader = convertReaderDtoToReader(dto);
        const temp = await ReaderModel.findById(reader._id);
        if (temp)
            throw new HttpError(409, "Reader already exists");
        //reader.roles = ['reader']; - default 'reader' in mongoose schema
        const readerDoc = new ReaderModel(reader);
        await readerDoc.save();
    }

    async changeRolesInAccount(id: number, roles: string[]): Promise<Reader> {
        const account = await ReaderModel.findById(id);
        if (!account)
            throw new HttpError(404, "Account not found");
        if (account.roles.includes('admin'))
            throw new HttpError(403, "You can't change roles of admin account");
        const allowedRoles = Object.values(Roles);
        const rolesFilter = roles.filter(role => allowedRoles.includes(role as Roles));
        if (rolesFilter.length !== roles.length)
            throw new HttpError(400, "Incorrect roles");
        account.roles = rolesFilter;
        await account.save();
        return account;
    }

    async editAccount(id: number, updReader: UpdateReaderDto): Promise<Reader> {
        console.log(updReader)

        const result =
            await ReaderModel.findByIdAndUpdate(id, {
                username: updReader.username,
                email: updReader.email,
                birthdate: updReader.birthDate
            }, {new: true})
        if (!result) throw new HttpError(404, "Account not found");
        const {_id, username, email, passHash, birthDate } = result;
        return {_id, username, email, passHash, birthDate }

    }

    async getAccount(id: number): Promise<Reader> { //ToDO roles check

        const result = await ReaderModel.findById(id).lean().exec();
        if (!result) throw new HttpError(404, "Account not found");
        const {_id, username, email, passHash, birthDate } = result;
        return {_id, username, email, passHash, birthDate }
    }

    async removeAccount(id: number): Promise<Reader> { //ToDO roles check
        const result = await ReaderModel.findByIdAndDelete(id);
        if (!result) throw new HttpError(404, "Account not found");
        const {_id, username, email, passHash, birthDate, roles } = result;
        return {_id, username, email, passHash, birthDate, roles }
    }

    async checkPassword(id: number, pass: string) { //ToDO roles check
        const account = await this.getAccount(id);
        console.log(account)
        if(!bcrypt.compareSync(pass, account.passHash))
            throw new HttpError(401, "Wrong credentials")
    }
}

export const accountServiceMongo = new AccountServiceImplMongo();