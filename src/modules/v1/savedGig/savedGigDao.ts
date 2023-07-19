import { SavedGigRequest } from "../../../interface/SavedGigRequest";
import { BaseDao } from "../base";

export class SavedGigDao extends BaseDao {
    async saveGig(params: SavedGigRequest.SaveGig) {
        this.save('gigs', {
            
        })
    }
}

export const savedGigDao = new SavedGigDao()