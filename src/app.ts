import {launchServer} from "./server.js";
import mongoose from "mongoose";
import {DB} from "./configurations/appConfig.ts";
import dotenv from "dotenv";

// const db = 'mongodb+srv://Igor_Shvets:btozd6NyDmREUOH6@cluster0.hnggvzn.mongodb.net/?appName=Cluster0';
//
// mongoose.connect(db).then(() => {
//     console.log("Connected with Mongo");
//     launchServer();
// })
dotenv.config(); //подгружаем енв

mongoose.connect(process.env.DB as string).then(() => {
    console.log("Connected with Mongo");
    launchServer();
}).catch(err => {
    console.log('Mongo connection failed', err.message);
});
//launchServer();

