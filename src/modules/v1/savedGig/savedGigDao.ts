import { SavedGigRequest } from "../../../interface/SavedGigRequest";
import { BaseDao } from "../base";

export class SavedGigDao extends BaseDao {
    async saveGig(params: SavedGigRequest.SaveGig) {
        await this.save('savedGigs', {
            userId: params.userData._id,
            gigId: params.gigId
        })
    }
}

export const savedGigDao = new SavedGigDao()