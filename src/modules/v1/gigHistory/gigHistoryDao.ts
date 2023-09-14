import { GigRequest } from "../../../interface/GigRequest";
import { BaseDao } from "../base";
import { MESSAGES } from "./gigHistoryConstant";
import mongoose from "mongoose";
import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config";

export class GigHistoryDao extends BaseDao {

    async addGigHistory(params: GigRequest.PostGig) {
        return await this.save("gigs", {
            ...params,
            userData: undefined,
            userId: params.userData._id
        })
    }

}

export const gigHistoryDao = new GigHistoryDao()