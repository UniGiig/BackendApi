import { GigRequest } from "../../../interface/GigRequest";
import { gigDao } from "./gigDao";
import { MESSAGES } from "./gigConstant";
import * as config from "../../../config";
import { GigStatus } from "./gigModel";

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

            const gigUpdate = await gigDao.updateGig(params);

            return config.MESSAGES.SUCCESS.RESPONSE(gigUpdate);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async rescheduleGig(params) {
        try {
            const gigDetail = await gigDao.getGigById(params);
            if (gigDetail?.userId.toString() !== params.userData._id) {
                return Promise.reject(MESSAGES.ERROR.INVAILID_GIG_ID);
            }

            const gigUpdate = await gigDao.addGig(params);

            return config.MESSAGES.SUCCESS.RESPONSE(gigUpdate);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getScheduledGigs(params) {
        try {
            params.gigType = config.CONSTANT.GIG_LIST_TYPE.SCHEDULED;
            const gigs = await gigDao.gigsList(params);
            return config.MESSAGES.SUCCESS.RESPONSE(gigs);
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getRequestsGigs(params) {
        try {
            const gigs = await gigDao.gigsList(params);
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