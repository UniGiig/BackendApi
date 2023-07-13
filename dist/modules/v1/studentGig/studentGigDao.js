"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentGigDao = exports.StudentGigDao = void 0;
const base_1 = require("../base");
const gig_1 = require("../gig");
const models_1 = require("../models");
const user_1 = require("../user");
const studentGigConstant_1 = require("./studentGigConstant");
class StudentGigDao extends base_1.BaseDao {
    async getApplicants(params, userData) {
        const gig = await gig_1.gigDao.findOne('gigs', { _id: params.gigId }, {}, {}, {});
        if (gig.userId !== userData.id) {
            return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS);
        }
        return await this.find('studentGigs', { gigId: params.gigId }, {}, {}, {}, {}, {
            path: 'userId',
            select: { 'email': 1, 'aboutYourSelf': 1, 'services': 1, 'jobsCompleted': 1 }
        });
    }
    async applyToGig(params) {
        try {
            const data = {
                gigId: params.gigId,
                userId: params.userData,
                status: models_1.Status.Pending
            };
            const currentApplication = await this.findOne('studentGigs', {
                gigId: params.gigId,
                userId: params.userData,
            }, {}, {}, {});
            if (currentApplication) {
                return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.STUDENT_ALREADY_APPLIED);
            }
            await this.save('studentGigs', data);
            await user_1.userDao.findOneAndUpdate('users', { _id: params.userData.id }, { $inc: { 'jobsApplied': 1 } }, {});
            await gig_1.gigDao.findOneAndUpdate('gigs', { _id: params.gigId }, { $inc: { 'appliedUsers': 1 } }, {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.StudentGigDao = StudentGigDao;
exports.studentGigDao = new StudentGigDao();
//# sourceMappingURL=studentGigDao.js.map