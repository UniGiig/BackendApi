import { GigRequest } from "../../../interface/GigRequest";
import { gigDao } from "./gigDao";
import { MESSAGES } from "./gigConstant";
import * as config from "../../../config";
import { gigHistoryDao } from "./../gigHistory/gigHistoryDao";
import { notificationDao } from "../notification";
import { userDao } from "../user";
import * as push from "../../../utils/notificationManager";
import * as appUtils from "../../../utils/appUtils";
import { smsManager } from "./../../../lib/SmsManager";
import { cronUtils } from "./../../../lib/cron";
import { sendReminderPushNotification } from "../../../utils/cron.util";
export class GigController {

    async getGigs(params) {
        try {
            console.log("params =>", params);
            const activeGigs = await gigDao.studentGigsList(params);
            const scheduledGigs = await gigDao.getStudentScheduledGigsList(params);

            return config.MESSAGES.SUCCESS.RESPONSE({ activeGigs, scheduledGigs });
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getClientHomeGigs(params) {
        try {
            const activeGigs = gigDao.getClientActiveGigs(params);
            const scheduledGigs = gigDao.getClientScheduledGigs(params);
            const gigsData = await Promise.all([activeGigs, scheduledGigs]);

            return config.MESSAGES.SUCCESS.RESPONSE({
                activeGigs: gigsData[0],
                scheduledGigs: gigsData[1]
            });

        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getGigDetail(params) {
        try {
            const gigDetail = await gigDao.getGigById(params);
            if (!gigDetail) {
                return Promise.reject(MESSAGES.ERROR.INVAILID_GIG_ID);
            }

            return config.MESSAGES.SUCCESS.RESPONSE(gigDetail);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async updateGig(id, params) {
        try {
            params = {...params, Id: id};
            console.log("params =>", params);
            const gigDetail = await gigDao.getGigById(params);
            console.log("gig details =>", gigDetail);
            if (gigDetail?.userId.toString() !== params.userData._id) {
                return Promise.reject(MESSAGES.ERROR.INVAILID_GIG_ID);
            }

            const gigId = gigDetail._id;

            delete gigDetail._id;

            const updateGig = { ...gigDetail, ...params, gigId, action: config.CONSTANT.GIG_ACTIONS.UPDATE };
            console.log("update gig params =>", updateGig);
            gigHistoryDao.addGigHistory(updateGig);

            const gigUpdate = await gigDao.updateGig(params);
            return config.MESSAGES.SUCCESS.RESPONSE(gigUpdate);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async rescheduleGig(params) {
        try {
            const gigDetail = await gigDao.getGigById({ Id: params.gigId });
            if (gigDetail?.userId.toString() !== params.userData._id) {
                return Promise.reject(MESSAGES.ERROR.INVAILID_GIG_ID);
            }
            const gigId = gigDetail._id;

            delete gigDetail._id;

            const reschedule = { ...gigDetail, ...params, gigId, action: config.CONSTANT.GIG_ACTIONS.RESCHEDULE };
            gigHistoryDao.addGigHistory(reschedule);

            const gigUpdate = await gigDao.rescheduleGig(params);


            const studentGigDetails = await gigDao.getStudentScheduledGigById({ Id: params.gigId });

            console.log("Reschedule Time", params.dateTime, typeof(params.dateTime))

            if (studentGigDetails?.status === config.CONSTANT.GIG_STATUS.SCHEDULED) {
                const userNotification = {
                    senderId: params.userData._id,
                    receiverId: studentGigDetails.userId,
                    title: "Gig Rescheduled",
                    message: `Your '${gigDetail.title}' gig is rescheduled to a different time.`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_RESCEHDULED,
                    otherData: { ...params, ...gigDetail, ...{ gigId: params.gigId } }
                };
            
                // Notification to the user who is hired for Gig
                notificationDao.addNotification(userNotification);
                push.sendUserRequestPush(userNotification);

                const reminderNotification = {
                    senderId: params.userData._id,
                    receiverId: studentGigDetails.userId,
                    title: "You have a gig scheduled in an hour!",
                    message: `Be sure to reach early`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_REMINDER,
                    otherData: { ...params, ...gigDetail, ...{ gigId: params.gigId } }
                };
    
                sendReminderPushNotification(                
                    {
                        reminderTitle: 'Gig Reminder',
                        reminderType: config.CONSTANT.REMINDER_TYPE.ONE_HOUR_BEFORE.toString(),
                        reminderDatetime: new Date(params.dateTime) ,
                        reminderNotification
                    }
                )
            }

            return config.MESSAGES.SUCCESS.RESPONSE(gigUpdate);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getScheduledGigs(params) {
        try {
            params.gigType = config.CONSTANT.GIG_LIST_TYPE.SCHEDULED;
            let gigs = <any> [];
            console.log("params =>", params);
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                gigs = await gigDao.getScheduledGigsForClient(params);
            } else {
                gigs = await gigDao.getStudentScheduledGigsList(params);
            }
            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getRequestsGigs(params) {
        try {
            let gigs = <any> [];
            params.gigType = config.CONSTANT.GIG_LIST_TYPE.REQUESTS;

            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                gigs = await gigDao.clientGigRequests(params);
            } else {
                gigs = await gigDao.getStudentAppliedGigsList(params);
            }

            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getPastGigs(params) {
        try {
            params.gigType = config.CONSTANT.GIG_LIST_TYPE.PAST;
            let gigs = <any> [];
            
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                gigs = await gigDao.clientPastGigs(params);
            } else {
                gigs = await gigDao.getStudentPastGigsList(params);
            }

            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async cancelGigs(params) {
        try {

            const gigDetails = await gigDao.getStudentGigById(params);

            if (!gigDetails) {
                return MESSAGES.ERROR.INVAILID_GIG_ID;
            }

            if (gigDetails?.status === config.CONSTANT.GIG_STATUS.CANCELLED) {
                return MESSAGES.ERROR.GIG_ALREADY_CANCELED;
            }

            const gigs = await gigDao.cancelGig(params);
            await gigDao.updateGigAsActive(gigs);

            let userNotification = {};
            let key = "";
            const gitDetails = await gigDao.getGigDetailsById({ Id: gigs.gigId });

            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                userNotification = {
                    senderId: params.userData.userId,
                    receiverId: gigs.userId,
                    title: "Gig Cancelled",
                    message: `Unfortunately,${params.userData.firstName} has canceled your scheduled ‘${gitDetails.title}' gig.`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_CENCELLED,
                    otherData: { ...params, ...gigDetails, ...{ gigId: gigs.gigId } }
                };

                key = `${params.userData.userId}-${gigs.userId}-${gigs.gigId}`

            } else {
                userNotification = {
                    senderId: params.userData.userId,
                    receiverId: gitDetails.userId,
                    title: "Gig Cancelled",
                    message: `Unfortunately,${params.userData.firstName} has canceled your scheduled ‘${gitDetails.title}' gig.`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_CENCELLED,
                    otherData: { ...params, ...gigDetails, ...{ gigId: gigs.gigId } }
                };

                key = `${gigDetails.userId}-${params.userData.userId}-${gigs.gigId}`
            }


            // Stop execution of scheduled reminder

            console.log("Cron Key",key)
           
            cronUtils.stopTask(key);
            

            // Notification to the user who is hired for Gig
            notificationDao.addNotification(userNotification);
            push.sendUserRequestPush(userNotification);

            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async updateGigAsComplete(params) {
        try {

            const gigDetails = await gigDao.getGigById(params);

            if (!gigDetails) {
                return MESSAGES.ERROR.INVAILID_GIG_ID;
            }

            if (gigDetails?.status == config.CONSTANT.GIG_STATUS.COMPLETED) {
                return MESSAGES.ERROR.GIG_ALREADY_COMPLETED;
            }

            const gigs = await gigDao.updateGigAsComplete(params);

            const scheduledGigs = await gigDao.findScheduledGigsForStudent(params);

            scheduledGigs.forEach(element => {
                gigDao.updateStudentSchduledGigsAsCompleted({Id: element._id});

                const userNotification = {
                    senderId: gigDetails.userId,
                    receiverId: element.userId,
                    title: "You have completed the gig successfully",
                    message: `UniGiig: Congratulations for completing ‘${gigDetails.title}’ gig successfully!`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_COMPLETED,
                    otherData: { ...params, ...gigDetails, ...{ gigId: params.Id } }
                };
    
                // Notification to the user who is hired for Gig
                notificationDao.addNotification(userNotification);
                push.sendUserRequestPush(userNotification);
            });
            
            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async unlistGigs(params) {
        try {
            const gigDetails = await gigDao.getGigById(params);

            if (!gigDetails) {
                return MESSAGES.ERROR.INVAILID_GIG_ID;
            }

            const applicantDetails = await gigDao.getApplicantsList(params);
            let gigs = {};
            if (applicantDetails.length > 0) {
                gigs = await gigDao.unlistGig(params);
            } else {
                gigs = await gigDao.closeGig(params);
            }

            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getMyGigs(params) {
        try {

            const myGigs = await gigDao.getMyGigs(params);
            return config.MESSAGES.SUCCESS.RESPONSE(myGigs);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async postGig(params: GigRequest.PostGig) {
        try {
            const gig = await gigDao.addGig(params);

            params.userId = params.userData._id;

            notificationDao.addNotification({
				receiverId: params.userData._id,
				title: "Gig Posted",
				message: `Your gig '${params.title}' posted successfully`,
				type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
				userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
				notificationType: config.CONSTANT.NOTIFICATIONS.GIG_CREATED,
				otherData: { ... params, gigId: gig._id }
			});

            params.gigId = gig._id;
            // Send async push notification to all the users
            this.sendGigPostNotificationToAllUser(params);

            
            return MESSAGES.SUCCESS.POST_GIG
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async sendGigPostNotificationToAllUser(params) {
        try {

            const users = await userDao.getAllActiveStudent(params);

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
                notificationDao.addNotification(notificationData);

                // This function is used to send push notification
                push.sendUserRequestPush(notificationData);
            });
            
            return 
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async hireApplicant(params: GigRequest.HireApplicant) {
        try {

            const gigDetails = await gigDao.getGigById({ Id: params.gigId}, true);
            const studentGig = await gigDao.getStudentAppliedGig(params);

            // TODO: check if user has opted for reminders and for what duration

            if (!gigDetails) {
                return Promise.reject(MESSAGES.ERROR.INVAILID_GIG_ID);
            }

            if (studentGig?.status == config.CONSTANT.GIG_STATUS.SCHEDULED) {
                return Promise.reject(MESSAGES.ERROR.GIG_ALREADY_SCHEDULED);
            }

            if (studentGig?.status == config.CONSTANT.GIG_STATUS.CANCELLED) {
                return Promise.reject(MESSAGES.ERROR.GIG_ALREADY_CANCELED);
            }

            if (!studentGig) {
                return Promise.reject(MESSAGES.ERROR.GIG_NOT_APPLIED);
            }

            const userNotification = {
                senderId: gigDetails.userId,
				receiverId: studentGig.userId,
				title: "You are hired for a gig",
				message: `Congratulations, you are hired for the gig '${gigDetails.title}'`,
				type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
				userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
				notificationType: config.CONSTANT.NOTIFICATIONS.STUDENT_HIRED,
				otherData: { ...params, ...gigDetails, ...{ gigId: params.gigId, reminder: true } }
			};

            // Notification to the user who is hired for Gig
            notificationDao.addNotification(userNotification);
            push.sendUserRequestPush(userNotification);

            const reminderNotification = {
                senderId: gigDetails.userId,
				receiverId: studentGig.userId,
				title: "You have a gig scheduled in an hour!",
				message: `Be sure to reach early`,
				type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
				userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
				notificationType: config.CONSTANT.NOTIFICATIONS.GIG_REMINDER,
				otherData: { ...params, ...gigDetails, ...{ gigId: params.gigId } }
			};

            console.log("Scheduled Time", gigDetails.dateTime, typeof(gigDetails.dateTime))

            sendReminderPushNotification(                
                {
                    reminderTitle: 'Gig Reminder',
                    reminderType: config.CONSTANT.REMINDER_TYPE.ONE_HOUR_BEFORE.toString(),
                    reminderDatetime: gigDetails.dateTime ,
                    reminderNotification
                }
            )

            if (config.SERVER.ENVIRONMENT !== "development") {
                const student = await userDao.findUserById({ _id: studentGig.userId });
                smsManager.studentHired(student.countryCode, student.mobileNo, gigDetails.title, `${params.userData.firstName} ${params.userData.lastName}`);
            }

            await gigDao.updateScheduledGig(params);
            await gigDao.updateAppliedStudent(params);

            return MESSAGES.SUCCESS.HIRED
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async cancelGigCron() {
        try {

            await gigDao.cronMakeGigExpireForRecurring();
            await gigDao.cronMakeGiigExpire();

            return config.MESSAGES.SUCCESS.RESPONSE({});
        } catch (error) {
            return Promise.reject(error)
        }
    }
}

export const gigController = new GigController();