import mongoose from "mongoose";
import { ReviewRequest } from "../../../interface/ReviewRequest";
import { BaseDao } from "../base";
import { IUser } from "../models";
import { MESSAGES } from "./versionConstant";
import { IVersion } from "./versionModel";

export class VersionDao extends BaseDao {

    private projectUser = { firstName: 1, lastName: 1, email: 1, isVirtual: 1, isInPerson: 1, address: 1, mobileNo: 1, profilePicture: 1, aboutYourSelf: 1, pushNotificationKey: 1, isPushNotification: 1 };

    async getVersion(params) {

        return await this.findOne('versions', { deviceType: params.deviceType },{}, {}, {});
    }

}

export const versionDao = new VersionDao()