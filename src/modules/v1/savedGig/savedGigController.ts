import { SavedGigRequest } from "../../../interface/SavedGigRequest";
import { savedGigDao } from "./savedGigDao";
import { MESSAGES } from "./savedGigConstant";
import { CONSTANT } from "../../../config";

export class SavedGigController {
    async saveGig(params: SavedGigRequest.SaveGig) {
        try {
            await savedGigDao.saveGig(params)
            return MESSAGES.SUCCESS.GIG_SAVED
        } catch (error) {
            return Promise.reject(error)
        }
    }
}

export const savedGigController = new SavedGigController();