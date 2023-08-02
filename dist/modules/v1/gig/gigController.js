"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigController = exports.GigController = void 0;
const gigDao_1 = require("./gigDao");
const gigConstant_1 = require("./gigConstant");
class GigController {
    async getGigs(params) {
        try {
            return await gigDao_1.gigDao.getGigs(params);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getMyGigs(params) {
        try {
            return await gigDao_1.gigDao.getMyGigs(params);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async postGig(params) {
        try {
            await gigDao_1.gigDao.addGig(params);
            return gigConstant_1.MESSAGES.SUCCESS.POST_GIG;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async hireApplicant(params) {
        try {
            await gigDao_1.gigDao.hireApplicants(params);
            return gigConstant_1.MESSAGES.SUCCESS.HIRED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.GigController = GigController;
exports.gigController = new GigController();
//# sourceMappingURL=gigController.js.map