import {launchServer} from "./server.js";
import mongoose from "mongoose";
import {DB} from "./configurations/appConfig.ts";

// const db = 'mongodb+srv://Igor_Shvets:btozd6NyDmREUOH6@cluster0.hnggvzn.mongodb.net/?appName=Cluster0';
//
// mongoose.connect(db).then(() => {
//     console.log("Connected with Mongo");
//     launchServer();
// })

mongoose.connect(DB).then(() => {
    console.log("Connected with Mongo");
    launchServer();
}).catch(err => {
    console.log('Mongo connection failed');
});
//launchServer();

