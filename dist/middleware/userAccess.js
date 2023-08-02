"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userAccess = exports.UserAccess = void 0;
const response_1 = require("../utils/response");
const customException_1 = require("../config/customException");
const config_1 = require("../config");
let customException = new customException_1.CustomException();
class UserAccess {
    constructor() {
    }
    allowList(...roles) {
        return (async (req, res, next) => {
            try {
                if (!(roles.includes(req.body.userData.status))) {
                    throw customException.accessDeniedException();
                }
                next();
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
    userType(user) {
        return (async (req, res, next) => {
            try {
                if (user !== req.body.userData.userType) {
                    throw customException.accessDeniedException();
                }
                next();
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
    // Should be used in most flows
    activeUserType(user) {
        return (async (req, res, next) => {
            try {
                if (user !== req.body.userData.userType) {
                    throw customException.accessDeniedException();
                }
                if (req.body.userData.status !== config_1.CONSTANT.STATUS.ACTIVE) {
                    throw customException.accessDeniedException();
                }
                next();
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.UserAccess = UserAccess;
exports.userAccess = new UserAccess();
//# sourceMappingURL=userAccess.js.map