const express = require('express');
const corsMiddleware = require("./middelwares/cors.middelware");
const dotEnv = require('dotenv');
dotEnv.config();
const connectDB = require('./config/dp.config');
connectDB();
const port = process.env.PORT;
const app = express();
app.use(express.json());
app.use(corsMiddleware);
const { logger } = require('./utilites/loggeruti'); // تأكد من اسم ملفك


    app.use('/api/v1/user', require('./routes/user.route'));
    app.use('/api/v1/auth', require('./routes/auth.route'));
    app.use('/api/v1/category', require('./routes/category.route'));
    app.use('/api/v1/subcategory', require('./routes/subcategory.route'));
    app.use('/api/v1/product', require('./routes/product.route'));
    app.use('/api/v1/cart', require('./routes/cart.route'));
    app.use('/api/v1/order', require('./routes/order.route'));
    app.use('/api/v1/report', require('./routes/report.route'));
    app.use('/api/v1/testimonial', require('./routes/testimonial.route'));
    app.use('/api/v1/ads', require('./routes/ads.route'));

    const AppError = require('./utilites/appError.uti');
    app.use((req, res, next) => {
    next(new AppError(`cant find ${req.originalUrl}`, 404));
    });

    const errorHandelar = require('./middelwares/errorHandlar.middleware');
    app.use(errorHandelar);
// server.js

app.listen(port, () => {

  logger.info(`Server started and logging to files...`); 
});
