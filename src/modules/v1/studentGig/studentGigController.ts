import { studentGigDao } from "./studentGigDao";
import { MESSAGES } from "./studentGigConstant";
import { AuthParams, StudentGigRequest } from "../../../interface";
import { gigDao } from "../gig";
import { notificationDao } from "../notification";
import * as config from "../../../config";
import * as push from "../../../utils/notificationManager";
import { smsManager } from "./../../../lib/SmsManager";
import { userDao } from "./../user/userDao";
export class SavedGigController {
    async getApplicants(params, userData: AuthParams) {
        try {

            const gigDetails = await gigDao.getGigById({ Id: params.gigId });
            
            if (gigDetails?.userId != userData._id) {
                return Promise.reject(MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS)
            }

            return await studentGigDao.getApplicants(params, userData)
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getApplicant(params, userData: AuthParams) {
        try {
            // return await studentGigDao.getApplicant(params, userData)
            // Get the gig to confirm properties
            const gig = await studentGigDao.findOne('gigs', {_id: params.gigId}, {
                _id: 1,
                userId: 1
            }, {}, {})
            if (!gig || gig.userId != userData._id) {
                return Promise.reject(MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS)
            }

            // Get the applicant
            const result = await studentGigDao.findOne('studentGigs', {
                gigId: gig._id,
                userId: params.studentId
            }, {}, {}, [
                {
                    path: 'userId',
                    select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode pushNotificationKey isPushNotification'
                }
            ])
            console.log("result =>", result);
            // Add the gig to the result
            result.gigId = gig;
    
            // Return the result
            return result
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async applyToGig(params: StudentGigRequest.ApplyGig) {
        try {
            console.log("Params",params)

            const gigDetails = await gigDao.getGigById({ Id: params.gigId });

            if (!gigDetails) {
                return Promise.reject(MESSAGES.ERROR.GIG_IS_NOT_EXIST);
            }

            const applicationDetails = await studentGigDao.findStudentGig(params);
            if (applicationDetails) {
                return Promise.reject(MESSAGES.ERROR.STUDENT_ALREADY_APPLIED)
            }

            params.userId = params.userData._id

            const ownerNotification = {
                userId: gigDetails.userId.toString(),
                senderId: params.userId.toString(),
				receiverId: gigDetails.userId.toString(),
				title: "New Gig Application",
				message: `${params.userData.firstName} ${params.userData.lastName} has applied to your '${gigDetails.title}' gig`,
				type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
				userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
				notificationType: config.CONSTANT.NOTIFICATIONS.GIG_APPLIED,
				otherData: { ...params, ...gigDetails, ...{ gigId: params.gigId }  }
			};

            console.log("Params",params)
            console.log("OwnerNotif", ownerNotification)
            // Notification to the owner of the Gig
            notificationDao.addNotification(ownerNotification);
            push.sendUserRequestPush(ownerNotification);

            if (config.SERVER.ENVIRONMENT !== "development") {
                const owner = await userDao.findUserById({ _id: gigDetails.userId });
                smsManager.studentApplied(owner.countryCode, owner.mobileNo, gigDetails.title, `${params.userData.firstName} ${params.userData.lastName}`);
            }

            const userNotification = {
                userId: params.userData._id.toString(),
                senderId: gigDetails.userId.toString(),
				receiverId: params.userData._id.toString(),
				title: "New Gig Application",
				message: `You have successfully applied to the gig '${gigDetails.title}'`,
				type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
				userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
				notificationType: config.CONSTANT.NOTIFICATIONS.GIG_APPLIED,
				otherData: { ...params, ...gigDetails, ...{ gigId: params.gigId }  }
			};

            console.log("UserNotif",userNotification)
            // Notification to the user who is applying for Gig
            notificationDao.addNotification(userNotification);
            push.sendUserRequestPush(userNotification);

            await studentGigDao.applyToGig(params)

            return MESSAGES.SUCCESS.STUDENT_APPLIED
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getMyGigs(params) {
        try {
            return await studentGigDao.getAllApplicants(params)
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getMyStudentGigs(params) {
        try {
            return await studentGigDao.getMyStudentGigs(params)
        } catch (error) {
            return Promise.reject(error)
        }
    }
}

export const studentGigController = new SavedGigController();