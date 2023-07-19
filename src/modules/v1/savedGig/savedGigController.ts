import { SavedGigRequest } from "../../../interface/SavedGigRequest";
import { savedGigDao } from "./savedGigDao";
import { MESSAGES } from "./savedGigConstant";
import { CONSTANT } from "../../../config";

export class SavedGigController {
    async saveGig(params: SavedGigRequest.SaveGig) {
        try {
            savedGigDao.saveGig(params)
        } catch (error) {
            return Promise.reject(error)
        }
    }
}

export const savedGigController = new SavedGigController();