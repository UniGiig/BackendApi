"use strict";

import * as _ from "lodash";

import { BaseDao } from "../base/BaseDao";
import * as config from "../../../config";
import * as mongoose from "mongoose";
import * as appUtils from "../../../utils/appUtils";
import { UserRequest, UserId, UserListingWithOrders, TokenData, ChangeForgotPasswordRequest, ChangePasswordRequest, ListingRequest, BlockRequest, AdminRequest, VerifyEmailOtp, VerifyOtp, UserData, AuthParams } from "../../../interface";
import { IGigReview } from "./gigReviewModel";
import { MESSAGES } from "./gigReviewConstant";

export class GigReviewDao extends BaseDao {

}

export const gigReviewDao = new GigReviewDao();