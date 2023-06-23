import { GigRequest } from "src/interface/GigRequest";
import { gigDao } from "./gigDao";
import { MESSAGES } from "./gigConstant";

export class GigController {
    async getGigs(params: Object) {
        try {
            return gigDao.getAllGigs(params)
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
}

export const gigController = new GigController();