require('dotenv').config();

const express = require('express');
const path = require('path');
const connectDB = require('./utils/db_connect');

// Import all models to register them with mongoose
require('./models/userModel');

const userRoutes = require('./routes/userRoute');
const surveyRoutes = require('./routes/surveyRoute');
const surveyQuestionRoutes = require('./routes/surveyQuestionRoute');
const optionRoutes = require('./routes/optionRoute');
const broadcastGroupRoutes = require('./routes/broadCastGroupRoute');

const cors = require('cors');

try {
    connectDB(process.env.DB_NAME);

    const app = express();

    app.use(cors());

    app.use('/static', express.static(path.join(__dirname, 'public')));

    app.use(express.json());

    //@TODO: add middleware to log the request
    app.use((req, res, next) => {
        console.log(req);
        //@TODO: Update logger
        next();
    })

    app.get('/', (req, res) => {
        res.send("Survey-Servea server...");
    });

    app.use('/api/user', userRoutes);
    app.use('/api/surveys', surveyRoutes);
    app.use('/api/questions', surveyQuestionRoutes);
    app.use('/api/options', optionRoutes);
    app.use('/api/broadcast-groups', broadcastGroupRoutes);

    app.use((err, req, res, next) => {
        if (res.headersSent) {
            return next(err)
        }
        //@TODO: based on the err type send the status code.
        res.status(500).send({
            error: err.message
        });
    })

    app.listen(process.env.PORT, () => {
        // console.log(process.env);
        console.log('Server is up and listening at port: ', process.env.PORT);
    });

} catch (err) {
    console.log(err);
}

