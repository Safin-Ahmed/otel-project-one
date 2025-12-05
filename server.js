const app = require("./app");
const PORT = process.env.PORT || 4000;
const logger = require('./logger');

const startServer = async () => {
    try {
        app.listen(PORT, () => {
            logger.info(`Listening on port: ${PORT}`);
        })
    }
    catch (error) {
        logger.error("Error in listening: ", error);
        process.exit();
    }
}

startServer()