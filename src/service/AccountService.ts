import {Reader, ReaderDto, UpdateReaderDto} from "../model/reader.ts";

export interface AccountService {
    createAccount: (dto: ReaderDto) => Promise<void>;
    getAccount: (id: number) => Promise<Reader>;
    removeAccount: (id: number) => Promise<Reader>;
    changePassword: (id: number, newPassword: string) => Promise<void>;
    editAccount: (id: number, newReaderData: UpdateReaderDto) => Promise<Reader>;
    changeRolesInAccount: (id: number, roles: string[]) => Promise<Reader>;
}