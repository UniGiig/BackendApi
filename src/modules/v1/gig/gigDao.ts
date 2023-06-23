import { GigRequest } from "src/interface/GigRequest";
import { BaseDao } from "../base";

export class GigDao extends BaseDao {
    async addGig (params: GigRequest.PostGig) {
        this.save("gigs", params)
    }

    async getAllGigs (params) {
        return await this.findLean('gigs', {}, {}, {})
    }
}

export const gigDao = new GigDao()