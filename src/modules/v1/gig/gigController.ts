import { GigRequest } from "../../../interface/GigRequest";
import { gigDao } from "./gigDao";
import { MESSAGES } from "./gigConstant";
import { CONSTANT, SERVER } from "../../../config";
import { studentGigDao } from "../studentGig";
import { Status } from "./gigModel";

export class GigController {
    async getGigs(params) {
        try {
            if (!(params.userData.status != CONSTANT.STATUS.ACTIVE)) {
                return Promise.reject(MESSAGES.ERROR.AUTH)
            }
            return await gigDao.studentHome()
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async postGig(params: GigRequest.PostGig) {
        try {
            if (!(params.userData.status != CONSTANT.STATUS.ACTIVE)) {
                return Promise.reject(MESSAGES.ERROR.AUTH)
            }
            await gigDao.addGig(params)
            return MESSAGES.SUCCESS.POST_GIG
        } catch (error) {
            return Promise.reject(error)
        }
    }
}

export const gigController = new GigController();