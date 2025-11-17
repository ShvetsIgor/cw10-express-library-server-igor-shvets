import {launchServer} from "./server.js";
import mongoose from "mongoose";

const db = 'mongodb+srv://Igor_Shvets:btozd6NyDmREUOH6@cluster0.hnggvzn.mongodb.net/?appName=Cluster0';

mongoose.connect(db).then(() => {
    console.log("Connected with Mongo");
    launchServer();
})

//launchServer();