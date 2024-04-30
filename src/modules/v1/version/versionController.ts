import { ReviewRequest } from "../../../interface/ReviewRequest";
import { versionDao } from "./versionDao";
import { gigDao } from "../gig/gigDao";
import { MESSAGES } from "./versionConstant";
import * as config from "../../../config";
import { notificationDao } from "../notification";
import * as push from "../../../utils/notificationManager";
export class VersionController {
    async getVersion(params) {
        try {
            const reviews = await versionDao.getVersion(params);

            return config.MESSAGES.SUCCESS.RESPONSE(reviews);
        } catch (error) {
            return Promise.reject(error);
        }
    }
}

export const versionController = new VersionController();