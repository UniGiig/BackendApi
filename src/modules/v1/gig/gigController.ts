import { GigRequest } from "../../../interface/GigRequest";
import { gigDao } from "./gigDao";
import { MESSAGES } from "./gigConstant";
import * as config from "../../../config";
import { GigStatus } from "./gigModel";

export class GigController {
    async getScheduledGigs(params) {
        try {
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
            const gigs = await gigDao.gigsList(params);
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