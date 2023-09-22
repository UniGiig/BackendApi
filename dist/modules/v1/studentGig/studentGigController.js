"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentGigController = exports.SavedGigController = void 0;
const studentGigDao_1 = require("./studentGigDao");
const studentGigConstant_1 = require("./studentGigConstant");
const gig_1 = require("../gig");
const notification_1 = require("../notification");
const config = require("../../../config");
class SavedGigController {
    async getApplicants(params, userData) {
        try {
            const gigDetails = await gig_1.gigDao.getGigById({ Id: params.gigId });
            if ((gigDetails === null || gigDetails === void 0 ? void 0 : gigDetails.userId) != userData._id) {
                return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS);
            }
            return await studentGigDao_1.studentGigDao.getApplicants(params, userData);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getApplicant(params, userData) {
        try {
            // return await studentGigDao.getApplicant(params, userData)
            // Get the gig to confirm properties
            const gig = await studentGigDao_1.studentGigDao.findOne('gigs', { _id: params.gigId }, {
                _id: 1,
                userId: 1
            }, {}, {});
            if (!gig || gig.userId != userData._id) {
                return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS);
            }
            // Get the applicant
            const result = await studentGigDao_1.studentGigDao.findOne('studentGigs', {
                gigId: gig._id,
                userId: params.studentId
            }, {}, {}, [
                {
                    path: 'userId',
                    select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode'
                }
            ]);
            // Add the gig to the result
            result.gigId = gig;
            // Return the result
            return result;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async applyToGig(params) {
        try {
            const gigDetails = await gig_1.gigDao.getGigById({ Id: params.gigId });
            if (!gigDetails) {
                return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.GIG_IS_NOT_EXIST);
            }
            const applicationDetails = await studentGigDao_1.studentGigDao.findStudentGig(params);
            if (applicationDetails) {
                return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.STUDENT_ALREADY_APPLIED);
            }
            notification_1.notificationDao.addNotification({
                receiverId: gigDetails.userId,
                title: "New Gig Application",
                message: `${params.userData.firstName} ${params.userData.lastName} has applied to your '${gigDetails.title}' gig`,
                type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                notificationType: config.CONSTANT.NOTIFICATIONS.GIG_APPLIED,
                otherData: Object.assign(Object.assign({}, params), gigDetails)
            });
            notification_1.notificationDao.addNotification({
                receiverId: params.userData._id,
                title: "New Gig Application",
                message: `You have successfully applied to the gig '${gigDetails.title}'`,
                type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                notificationType: config.CONSTANT.NOTIFICATIONS.GIG_APPLIED,
                otherData: Object.assign(Object.assign({}, params), gigDetails)
            });
            await studentGigDao_1.studentGigDao.applyToGig(params);
            return studentGigConstant_1.MESSAGES.SUCCESS.STUDENT_APPLIED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getMyGigs(params) {
        try {
            return await studentGigDao_1.studentGigDao.getAllApplicants(params);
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