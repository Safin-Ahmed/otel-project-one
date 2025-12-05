const userService = require("../services/userService");
const logger = require("../logger");

class UserController {
    createUser(req, res) {
        logger.info("Creating User");
        userService.createUser();

        return res.status(200).json({
            success: true
        })
    }
}

module.exports = new UserController();