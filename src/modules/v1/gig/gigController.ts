import { GigRequest } from "../../../interface/GigRequest";
import { gigDao } from "./gigDao";
import { MESSAGES } from "./gigConstant";
import * as config from "../../../config";
import { gigHistoryDao } from "./../gigHistory/gigHistoryDao";
import { notificationDao } from "../notification";
export class GigController {

    async getGigs(params) {
        try {
            const gigs = await gigDao.gigsList(params);
            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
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

    async updateGig(params) {
        try {
            const gigDetail = await gigDao.getGigById(params);
            if (gigDetail?.userId.toString() !== params.userData._id) {
                return Promise.reject(MESSAGES.ERROR.INVAILID_GIG_ID);
            }

            const gigId = gigDetail._id;

            delete gigDetail._id;

            const updateGig = { ...gigDetail, ...params, gigId, action: config.CONSTANT.GIG_ACTIONS.UPDATE };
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

            const gigUpdate = await gigDao.addGig(params);

            return config.MESSAGES.SUCCESS.RESPONSE(gigUpdate);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getScheduledGigs(params) {
        try {
            params.gigType = config.CONSTANT.GIG_LIST_TYPE.SCHEDULED;
            let gigs = <any> [];
            
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                gigs = await gigDao.gigsList(params);
            } else {
                gigs = await gigDao.getStudentPastGigsList(params);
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
                gigs = await gigDao.gigsList(params);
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
                gigs = await gigDao.gigsList(params);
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

            const gitDetails = await gigDao.getGigById(params);

            if (!gitDetails || gitDetails.userId.toString() != params.userData._id) {
                return MESSAGES.ERROR.INVAILID_GIG_ID;
            }

            const gigs = await gigDao.cancelGig(params);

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

            notificationDao.addNotification({
				receiverId: params.userData._id,
				title: "Gig Posted",
				message: `Your gig '${params.title}' posted successfully`,
				type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
				userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
				notificationType: config.CONSTANT.NOTIFICATIONS.GIG_CREATED,
				otherData: params
			});

            await gigDao.addGig(params)
            return MESSAGES.SUCCESS.POST_GIG
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async hireApplicant(params: GigRequest.HireApplicant) {
        try {
            await gigDao.hireApplicants(params)
            return MESSAGES.SUCCESS.HIRED
        } catch (error) {
            return Promise.reject(error)
        }
    }
}

export const gigController = new GigController();