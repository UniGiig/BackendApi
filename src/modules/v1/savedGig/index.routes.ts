import { auth } from "../../../middleware/AuthToken";
import { BaseRoute } from "../../../routes/routes";
import * as gigValidator from "./savedGigValidator";
import { handleError, sendResp } from "../../../utils/response";
import { savedGigController } from "./savedGigController";
import { userAccess } from "../../../middleware/userAccess";
import { CONSTANT } from "../../../config";
import { UserType } from "../models";

export class SavedGigRoute extends BaseRoute {

    public static path = '/savedGig'
    public static instance: SavedGigRoute;

    private constructor() {
        super()
        this.init()
    }

    static get router() {
        if (!SavedGigRoute.instance) {
            SavedGigRoute.instance = new SavedGigRoute()
        }
        return SavedGigRoute.instance.router
    }

    private init() {
    }
}