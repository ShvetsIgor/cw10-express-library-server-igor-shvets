import express from 'express';
import {PORT} from "./configurations/appConfig.js";
import {errorHandler} from "./errorHandler/errorHandler.js";
import {bookRouter} from "./routers/bookRouter.js";

export const launchServer = () => {
    const app = express();

    // ======================== Middleware ========================
    app.use(express.json());

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    })




    // ======================== Routers ===========================
    app.use('/api', bookRouter);

    app.use((req, res) => {   //если не попадаем ни на один раут - ошибка
        res.status(404).send('Page not found');
    })

    // ======================= ErrorHandler =======================
    app.use(errorHandler);
}