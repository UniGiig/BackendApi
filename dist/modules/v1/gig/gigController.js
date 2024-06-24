"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigController = exports.GigController = void 0;
const gigDao_1 = require("./gigDao");
const gigConstant_1 = require("./gigConstant");
const config = require("../../../config");
const gigHistoryDao_1 = require("./../gigHistory/gigHistoryDao");
const notification_1 = require("../notification");
const user_1 = require("../user");
const push = require("../../../utils/notificationManager");
const SmsManager_1 = require("./../../../lib/SmsManager");
const cron_1 = require("./../../../lib/cron");
const cron_util_1 = require("../../../utils/cron.util");
class GigController {
    async getGigs(params) {
        try {
            console.log("params =>", params);
            const activeGigs = await gigDao_1.gigDao.studentGigsList(params);
            const scheduledGigs = await gigDao_1.gigDao.getStudentScheduledGigsList(params);
            return config.MESSAGES.SUCCESS.RESPONSE({ activeGigs, scheduledGigs });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getClientHomeGigs(params) {
        try {
            const activeGigs = gigDao_1.gigDao.getClientActiveGigs(params);
            const scheduledGigs = gigDao_1.gigDao.getClientScheduledGigs(params);
            const gigsData = await Promise.all([activeGigs, scheduledGigs]);
            return config.MESSAGES.SUCCESS.RESPONSE({
                activeGigs: gigsData[0],
                scheduledGigs: gigsData[1]
            });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getGigDetail(params) {
        try {
            const gigDetail = await gigDao_1.gigDao.getGigById(params);
            if (!gigDetail) {
                return Promise.reject(gigConstant_1.MESSAGES.ERROR.INVAILID_GIG_ID);
            }
            return config.MESSAGES.SUCCESS.RESPONSE(gigDetail);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async updateGig(id, params) {
        try {
            params = Object.assign(Object.assign({}, params), { Id: id });
            console.log("params =>", params);
            const gigDetail = await gigDao_1.gigDao.getGigById(params);
            console.log("gig details =>", gigDetail);
            if ((gigDetail === null || gigDetail === void 0 ? void 0 : gigDetail.userId.toString()) !== params.userData._id) {
                return Promise.reject(gigConstant_1.MESSAGES.ERROR.INVAILID_GIG_ID);
            }
            const gigId = gigDetail._id;
            delete gigDetail._id;
            const updateGig = Object.assign(Object.assign(Object.assign({}, gigDetail), params), { gigId, action: config.CONSTANT.GIG_ACTIONS.UPDATE });
            console.log("update gig params =>", updateGig);
            gigHistoryDao_1.gigHistoryDao.addGigHistory(updateGig);
            const gigUpdate = await gigDao_1.gigDao.updateGig(params);
            return config.MESSAGES.SUCCESS.RESPONSE(gigUpdate);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async rescheduleGig(params) {
        try {
            const gigDetail = await gigDao_1.gigDao.getGigById({ Id: params.gigId });
            if ((gigDetail === null || gigDetail === void 0 ? void 0 : gigDetail.userId.toString()) !== params.userData._id) {
                return Promise.reject(gigConstant_1.MESSAGES.ERROR.INVAILID_GIG_ID);
            }
            const gigId = gigDetail._id;
            delete gigDetail._id;
            const reschedule = Object.assign(Object.assign(Object.assign({}, gigDetail), params), { gigId, action: config.CONSTANT.GIG_ACTIONS.RESCHEDULE });
            gigHistoryDao_1.gigHistoryDao.addGigHistory(reschedule);
            const gigUpdate = await gigDao_1.gigDao.rescheduleGig(params);
            const studentGigDetails = await gigDao_1.gigDao.getStudentScheduledGigById({ Id: params.gigId });
            console.log("Reschedule Time", params.dateTime, typeof (params.dateTime));
            if ((studentGigDetails === null || studentGigDetails === void 0 ? void 0 : studentGigDetails.status) === config.CONSTANT.GIG_STATUS.SCHEDULED) {
                const userNotification = {
                    senderId: params.userData._id,
                    receiverId: studentGigDetails.userId,
                    title: "Gig Rescheduled",
                    message: `Your '${gigDetail.title}' gig is rescheduled to a different time.`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_RESCEHDULED,
                    otherData: Object.assign(Object.assign(Object.assign({}, params), gigDetail), { gigId: params.gigId })
                };
                // Notification to the user who is hired for Gig
                notification_1.notificationDao.addNotification(userNotification);
                push.sendUserRequestPush(userNotification);
                const reminderNotification = {
                    senderId: params.userData._id,
                    receiverId: studentGigDetails.userId,
                    title: "You have a gig scheduled in an hour!",
                    message: `Be sure to reach early`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_REMINDER,
                    otherData: Object.assign(Object.assign(Object.assign({}, params), gigDetail), { gigId: params.gigId })
                };
                (0, cron_util_1.sendReminderPushNotification)({
                    reminderTitle: 'Gig Reminder',
                    reminderType: config.CONSTANT.REMINDER_TYPE.ONE_HOUR_BEFORE.toString(),
                    reminderDatetime: new Date(params.dateTime),
                    reminderNotification
                });
            }
            return config.MESSAGES.SUCCESS.RESPONSE(gigUpdate);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getScheduledGigs(params) {
        try {
            params.gigType = config.CONSTANT.GIG_LIST_TYPE.SCHEDULED;
            let gigs = [];
            console.log("params =>", params);
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                gigs = await gigDao_1.gigDao.getScheduledGigsForClient(params);
            }
            else {
                gigs = await gigDao_1.gigDao.getStudentScheduledGigsList(params);
            }
            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getRequestsGigs(params) {
        try {
            let gigs = [];
            params.gigType = config.CONSTANT.GIG_LIST_TYPE.REQUESTS;
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                gigs = await gigDao_1.gigDao.clientGigRequests(params);
            }
            else {
                gigs = await gigDao_1.gigDao.getStudentAppliedGigsList(params);
            }
            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getPastGigs(params) {
        try {
            params.gigType = config.CONSTANT.GIG_LIST_TYPE.PAST;
            let gigs = [];
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                gigs = await gigDao_1.gigDao.clientPastGigs(params);
            }
            else {
                gigs = await gigDao_1.gigDao.getStudentPastGigsList(params);
            }
            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async cancelGigs(params) {
        try {
            const gigDetails = await gigDao_1.gigDao.getStudentGigById(params);
            if (!gigDetails) {
                return gigConstant_1.MESSAGES.ERROR.INVAILID_GIG_ID;
            }
            if ((gigDetails === null || gigDetails === void 0 ? void 0 : gigDetails.status) === config.CONSTANT.GIG_STATUS.CANCELLED) {
                return gigConstant_1.MESSAGES.ERROR.GIG_ALREADY_CANCELED;
            }
            const gigs = await gigDao_1.gigDao.cancelGig(params);
            await gigDao_1.gigDao.updateGigAsActive(gigs);
            let userNotification = {};
            let key = "";
            const gitDetails = await gigDao_1.gigDao.getGigDetailsById({ Id: gigs.gigId });
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                userNotification = {
                    senderId: params.userData.userId,
                    receiverId: gigs.userId,
                    title: "Gig Cancelled",
                    message: `Unfortunately,${params.userData.firstName} has canceled your scheduled ‘${gitDetails.title}' gig.`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_CENCELLED,
                    otherData: Object.assign(Object.assign(Object.assign({}, params), gigDetails), { gigId: gigs.gigId })
                };
                key = `${params.userData.userId}-${gigs.userId}-${gigs.gigId}`;
            }
            else {
                userNotification = {
                    senderId: params.userData.userId,
                    receiverId: gitDetails.userId,
                    title: "Gig Cancelled",
                    message: `Unfortunately,${params.userData.firstName} has canceled your scheduled ‘${gitDetails.title}' gig.`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_CENCELLED,
                    otherData: Object.assign(Object.assign(Object.assign({}, params), gigDetails), { gigId: gigs.gigId })
                };
                key = `${gigDetails.userId}-${params.userData.userId}-${gigs.gigId}`;
            }
            // Stop execution of scheduled reminder
            console.log("Cron Key", key);
            cron_1.cronUtils.stopTask(key);
            // Notification to the user who is hired for Gig
            notification_1.notificationDao.addNotification(userNotification);
            push.sendUserRequestPush(userNotification);
            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async updateGigAsComplete(params) {
        try {
            const gigDetails = await gigDao_1.gigDao.getGigById(params);
            if (!gigDetails) {
                return gigConstant_1.MESSAGES.ERROR.INVAILID_GIG_ID;
            }
            if ((gigDetails === null || gigDetails === void 0 ? void 0 : gigDetails.status) == config.CONSTANT.GIG_STATUS.COMPLETED) {
                return gigConstant_1.MESSAGES.ERROR.GIG_ALREADY_COMPLETED;
            }
            const gigs = await gigDao_1.gigDao.updateGigAsComplete(params);
            const scheduledGigs = await gigDao_1.gigDao.findScheduledGigsForStudent(params);
            scheduledGigs.forEach(element => {
                gigDao_1.gigDao.updateStudentSchduledGigsAsCompleted({ Id: element._id });
                const userNotification = {
                    senderId: gigDetails.userId,
                    receiverId: element.userId,
                    title: "You have completed the gig successfully",
                    message: `UniGiig: Congratulations for completing ‘${gigDetails.title}’ gig successfully!`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_COMPLETED,
                    otherData: Object.assign(Object.assign(Object.assign({}, params), gigDetails), { gigId: params.Id })
                };
                // Notification to the user who is hired for Gig
                notification_1.notificationDao.addNotification(userNotification);
                push.sendUserRequestPush(userNotification);
            });
            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async unlistGigs(params) {
        try {
            const gigDetails = await gigDao_1.gigDao.getGigById(params);
            if (!gigDetails) {
                return gigConstant_1.MESSAGES.ERROR.INVAILID_GIG_ID;
            }
            const applicantDetails = await gigDao_1.gigDao.getApplicantsList(params);
            let gigs = {};
            if (applicantDetails.length > 0) {
                gigs = await gigDao_1.gigDao.unlistGig(params);
            }
            else {
                gigs = await gigDao_1.gigDao.closeGig(params);
            }
            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getMyGigs(params) {
        try {
            const myGigs = await gigDao_1.gigDao.getMyGigs(params);
            return config.MESSAGES.SUCCESS.RESPONSE(myGigs);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async postGig(params) {
        try {
            const gig = await gigDao_1.gigDao.addGig(params);
            params.userId = params.userData._id;
            notification_1.notificationDao.addNotification({
                receiverId: params.userData._id,
                title: "Gig Posted",
                message: `Your gig '${params.title}' posted successfully`,
                type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                notificationType: config.CONSTANT.NOTIFICATIONS.GIG_CREATED,
                otherData: Object.assign(Object.assign({}, params), { gigId: gig._id })
            });
            params.gigId = gig._id;
            // Send async push notification to all the users
            this.sendGigPostNotificationToAllUser(params);
            return gigConstant_1.MESSAGES.SUCCESS.POST_GIG;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async sendGigPostNotificationToAllUser(params) {
        try {
            const users = await user_1.userDao.getAllActiveStudent(params);
            users.forEach(element => {
                const notificationData = {
                    userId: element._id,
                    receiverId: element._id,
                    senderId: params.userId,
                    title: "Gig Posted",
                    message: `${params.userData.firstName} ${params.userData.lastName} has just posted a new gig '${params.title}'`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_CREATED,
                    otherData: params
                };
                notification_1.notificationDao.addNotification(notificationData);
                // This function is used to send push notification
                push.sendUserRequestPush(notificationData);
            });
            return;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async hireApplicant(params) {
        try {
            const gigDetails = await gigDao_1.gigDao.getGigById({ Id: params.gigId }, true);
            const studentGig = await gigDao_1.gigDao.getStudentAppliedGig(params);
            // TODO: check if user has opted for reminders and for what duration
            if (!gigDetails) {
                return Promise.reject(gigConstant_1.MESSAGES.ERROR.INVAILID_GIG_ID);
            }
            if ((studentGig === null || studentGig === void 0 ? void 0 : studentGig.status) == config.CONSTANT.GIG_STATUS.SCHEDULED) {
                return Promise.reject(gigConstant_1.MESSAGES.ERROR.GIG_ALREADY_SCHEDULED);
            }
            if ((studentGig === null || studentGig === void 0 ? void 0 : studentGig.status) == config.CONSTANT.GIG_STATUS.CANCELLED) {
                return Promise.reject(gigConstant_1.MESSAGES.ERROR.GIG_ALREADY_CANCELED);
            }
            if (!studentGig) {
                return Promise.reject(gigConstant_1.MESSAGES.ERROR.GIG_NOT_APPLIED);
            }
            const userNotification = {
                senderId: gigDetails.userId,
                receiverId: studentGig.userId,
                title: "You are hired for a gig",
                message: `Congratulations, you are hired for the gig '${gigDetails.title}'`,
                type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                notificationType: config.CONSTANT.NOTIFICATIONS.STUDENT_HIRED,
                otherData: Object.assign(Object.assign(Object.assign({}, params), gigDetails), { gigId: params.gigId, reminder: true })
            };
            // Notification to the user who is hired for Gig
            notification_1.notificationDao.addNotification(userNotification);
            push.sendUserRequestPush(userNotification);
            const reminderNotification = {
                senderId: gigDetails.userId,
                receiverId: studentGig.userId,
                title: "You have a gig scheduled in an hour!",
                message: `Be sure to reach early`,
                type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                notificationType: config.CONSTANT.NOTIFICATIONS.GIG_REMINDER,
                otherData: Object.assign(Object.assign(Object.assign({}, params), gigDetails), { gigId: params.gigId })
            };
            console.log("Scheduled Time", gigDetails.dateTime, typeof (gigDetails.dateTime));
            (0, cron_util_1.sendReminderPushNotification)({
                reminderTitle: 'Gig Reminder',
                reminderType: config.CONSTANT.REMINDER_TYPE.ONE_HOUR_BEFORE.toString(),
                reminderDatetime: gigDetails.dateTime,
                reminderNotification
            });
            if (config.SERVER.ENVIRONMENT !== "development") {
                const student = await user_1.userDao.findUserById({ _id: studentGig.userId });
                SmsManager_1.smsManager.studentHired(student.countryCode, student.mobileNo, gigDetails.title, `${params.userData.firstName} ${params.userData.lastName}`);
            }
            await gigDao_1.gigDao.updateScheduledGig(params);
            await gigDao_1.gigDao.updateAppliedStudent(params);
            return gigConstant_1.MESSAGES.SUCCESS.HIRED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async cancelGigCron() {
        try {
            await gigDao_1.gigDao.cronMakeGigExpireForRecurring();
            await gigDao_1.gigDao.cronMakeGiigExpire();
            return config.MESSAGES.SUCCESS.RESPONSE({});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.GigController = GigController;
exports.gigController = new GigController();
//# sourceMappingURL=gigController.js.map