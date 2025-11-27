import mysql from "mysql2/promise"
import dotenv from "dotenv";
import {Roles} from "../utils/libTypes.ts";
dotenv.config(); //достаточно только тут энв
export const PORT = 3050;

export const DB = process.env.DB || 'mongodb+srv://Igor_Shvets:btozd6NyDmREUOH6@cluster0.hnggvzn.mongodb.net/library?appName=Cluster0';
export const ACCOUNT_DB = process.env.DB || 'mongodb+srv://Igor_Shvets:btozd6NyDmREUOH6@cluster0.hnggvzn.mongodb.net/readers_account?appName=Cluster0';

export const pool = mysql.createPool({
    host: process.env.SQL_HOST,
    port: +process.env.SQL_PORT!,
    user: process.env.SQL_USER,
    password: process.env.SQL_PASSWORD,
    database: process.env.SQL_DB_NAME
})

export const skipRoutesArr = ["POST/account"];

export const pathRoles = {
    "GET/account/byId": Roles.READER,
    "PATCH/account/password": [Roles.READER],

}