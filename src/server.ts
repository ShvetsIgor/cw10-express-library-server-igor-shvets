//import dotenv from "dotenv";
//dotenv.config(); //тут не надо -> подключаем в appConfig
import express from 'express';
import {PORT, skipRoutesArr} from "./configurations/appConfig.js";
import {errorHandler} from "./errorHandler/errorHandler.js";
import {bookRouter} from "./routers/bookRouter.js";
import morgan from "morgan";
import * as fs from "node:fs";
import {accountRouter} from "./routers/accountRouter.ts";
import {authenticate, skipRoutes} from "./middleware/authentication.ts";
import {accountServiceMongo} from "./service/AccountServiceImplMongo.ts";



export const launchServer = () => {
    const app = express();



    // app.listen(PORT, () => {
    //     console.log(`Server is running on http://localhost:${PORT}`);
    // })

    app.listen(process.env.PORT, () => {
        console.log(`Server is running on http://localhost:${process.env.PORT}`);
    })

    const logStream = fs.createWriteStream('app.log', {flags: 'a'})

    // ======================== Middleware ========================
    app.use(authenticate(accountServiceMongo));
    app.use(skipRoutes(skipRoutesArr));

    app.use(express.json());

    app.use(morgan('combined')) //morgan logger
    app.use(morgan('common', {stream: logStream}))

    // winston
    // pino
    // Log4js

    // ======================== Routers ===========================
    app.use('/api', bookRouter);
    app.use('/account', accountRouter);

    app.use((req, res) => {   //если не попадаем ни на один раут - ошибка
        res.status(404).send('Page not found');
    })

    // ======================= ErrorHandler =======================
    app.use(errorHandler);
}