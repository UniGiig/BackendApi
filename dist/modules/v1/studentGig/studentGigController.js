"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentGigController = exports.SavedGigController = void 0;
const studentGigDao_1 = require("./studentGigDao");
const studentGigConstant_1 = require("./studentGigConstant");
class SavedGigController {
    async getApplicants(params, userData) {
        try {
            return await studentGigDao_1.studentGigDao.getApplicants(params, userData);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async applyToGig(params) {
        try {
            await studentGigDao_1.studentGigDao.applyToGig(params);
            return studentGigConstant_1.MESSAGES.SUCCESS.STUDENT_APPLIED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getMyGigs(params) {
        try {
            return await studentGigDao_1.studentGigDao.getMyGigs(params);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getMyStudentGigs(params) {
        try {
            return await studentGigDao_1.studentGigDao.getMyStudentGigs(params);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.SavedGigController = SavedGigController;
exports.studentGigController = new SavedGigController();
//# sourceMappingURL=studentGigController.js.map