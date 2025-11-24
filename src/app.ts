//import dotenv from "dotenv";
//dotenv.config(); //тут не надо -> подключаем в appConfig
import {launchServer} from "./server.js";
import mongoose from "mongoose";
// import {DB} from "./configurations/appConfig.ts";


// const db = 'mongodb+srv://Igor_Shvets:btozd6NyDmREUOH6@cluster0.hnggvzn.mongodb.net/?appName=Cluster0';
//
// mongoose.connect(db).then(() => {
//     console.log("Connected with Mongo");
//     launchServer();
// })


mongoose.connect(process.env.DB as string).then(() => {
    console.log("Connected with Mongo");
    // console.log('ENV IN DB MODULE:', {
    //     user: process.env.SQL_USER,
    //     password: process.env.SQL_PASSWORD,
    //     db: process.env.SQL_DB_NAME,
    // });
    launchServer();
}).catch(err => {
    console.log('Mongo connection failed', err.message);
});
//launchServer();

