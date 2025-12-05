const express = require("express");
const cors = require("cors");
const helmet = require('helmet');
const errorHandler = require("./errorHandler");
const userRouter = require("./routes/userRoute");

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use('/api/users', userRouter);

app.use(errorHandler);

module.exports = app;