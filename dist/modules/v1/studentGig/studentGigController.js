"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentGigController = exports.SavedGigController = void 0;
const studentGigDao_1 = require("./studentGigDao");
const studentGigConstant_1 = require("./studentGigConstant");
const gig_1 = require("../gig");
const notification_1 = require("../notification");
const config = require("../../../config");
const push = require("../../../utils/notificationManager");
const SmsManager_1 = require("./../../../lib/SmsManager");
const userDao_1 = require("./../user/userDao");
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
                    select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode pushNotificationKey isPushNotification'
                }
            ]);
            console.log("result =>", result);
            // Add the gig to the result
            result.gigId = gig;
            // Return the result
            return result;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async showInterestInGig(params) {
        try {
            const gigDetails = await gig_1.gigDao.getGigById({ Id: params.gigId });
            if (!gigDetails) {
                return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.GIG_IS_NOT_EXIST);
            }
            return await studentGigDao_1.studentGigDao.showInterestInGig(params);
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
            if (applicationDetails.status === config.CONSTANT.GIG_STATUS.APPLIED) {
                return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.STUDENT_ALREADY_APPLIED);
            }
            params.userId = params.userData._id;
            const ownerNotification = {
                senderId: params.userId,
                receiverId: gigDetails.userId,
                title: "New Gig Application",
                message: `${params.userData.firstName} ${params.userData.lastName} has applied to your '${gigDetails.title}' gig`,
                type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                notificationType: config.CONSTANT.NOTIFICATIONS.GIG_APPLIED,
                otherData: Object.assign(Object.assign(Object.assign({}, params), gigDetails), { gigId: params.gigId })
            };
            // Notification to the owner of the Gig
            notification_1.notificationDao.addNotification(ownerNotification);
            push.sendUserRequestPush(ownerNotification);
            if (config.SERVER.ENVIRONMENT !== "development") {
                const owner = await userDao_1.userDao.findUserById({ _id: gigDetails.userId });
                SmsManager_1.smsManager.studentApplied(owner.countryCode, owner.mobileNo, gigDetails.title, `${params.userData.firstName} ${params.userData.lastName}`);
            }
            const userNotification = {
                senderId: gigDetails.userId,
                receiverId: params.userData._id,
                title: "New Gig Application",
                message: `You have successfully applied to the gig '${gigDetails.title}'`,
                type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                notificationType: config.CONSTANT.NOTIFICATIONS.GIG_APPLIED,
                otherData: Object.assign(Object.assign(Object.assign({}, params), gigDetails), { gigId: params.gigId })
            };
            // Notification to the user who is applying for Gig
            notification_1.notificationDao.addNotification(userNotification);
            push.sendUserRequestPush(userNotification);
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
    // Update chat status of a student applied gig; uses studentId and gigId to retrieve and update
    async updateChatStatus(params) {
        try {
            const { gigId, userId, isClient } = params;
            const result = await studentGigDao_1.studentGigDao.findStudentGig({ gigId: gigId, userData: { _id: userId } });
            if (!result) {
                return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.STUDENT_DID_NOT_APPLY_OR_SHOW_INTEREST);
            }
            let chatStatus = result.chatStatus;
            if (chatStatus === config.CONSTANT.GIG_CHAT_STATUS.NO_COMMUNICATION) {
                if (isClient)
                    chatStatus = config.CONSTANT.GIG_CHAT_STATUS.CLIENT_MESSAGED;
                else
                    chatStatus = config.CONSTANT.GIG_CHAT_STATUS.STUDENT_MESSAGED;
            }
            else if ((isClient && chatStatus === config.CONSTANT.GIG_CHAT_STATUS.STUDENT_MESSAGED) || (!isClient && chatStatus === config.CONSTANT.GIG_CHAT_STATUS.CLIENT_MESSAGED))
                chatStatus = config.CONSTANT.GIG_CHAT_STATUS.ONGOING_COMMUNICATION;
            return await studentGigDao_1.studentGigDao.updateMyStudentGigs({ userId: userId, gigId: gigId }, { chatStatus: chatStatus });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.SavedGigController = SavedGigController;
exports.studentGigController = new SavedGigController();
//# sourceMappingURL=studentGigController.js.map