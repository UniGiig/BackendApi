"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigController = exports.GigController = void 0;
const gigDao_1 = require("./gigDao");
const gigConstant_1 = require("./gigConstant");
const config_1 = require("../../../config");
class GigController {
    async getGigs(params) {
        try {
            if (!(params.userData.status != config_1.CONSTANT.STATUS.ACTIVE)) {
                return Promise.reject(gigConstant_1.MESSAGES.ERROR.AUTH);
            }
            return await gigDao_1.gigDao.studentHome();
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async postGig(params) {
        try {
            if (!(params.userData.status != config_1.CONSTANT.STATUS.ACTIVE)) {
                return Promise.reject(gigConstant_1.MESSAGES.ERROR.AUTH);
            }
            await gigDao_1.gigDao.addGig(params);
            return gigConstant_1.MESSAGES.SUCCESS.POST_GIG;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.GigController = GigController;
exports.gigController = new GigController();
//# sourceMappingURL=gigController.js.map