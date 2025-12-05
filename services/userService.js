const logger = require('../logger');

class UserService {
    async createUser(data) {
        logger.info("Creating User: ", data)
    }
}

module.exports = new UserService();