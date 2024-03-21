"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userDao = exports.UserDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
const config = require("../../../config");
const mongoose = require("mongoose");
const userModel_1 = require("./userModel");
const userConstant_1 = require("./userConstant");
class UserDao extends BaseDao_1.BaseDao {
    constructor() {
        super(...arguments);
        /**
         * @description this function is used for add address by user
         */ /*
    addAddress = async (params: UserRequest.AddAddress) => {
        let query: any = {};
        let update: any = {};
        query._id = params.userData.userId;
   
        update["$push"] = {
            addresses: {
                "address": params.address,
                "addressType": params.addressType,
                "landmark": params.landmark,
                "city": params.city,
                "houseNo": params.houseNo,
                "coordinates": params.coordinates,
                "state": params.state,
                "pincode": params.pincode,
                "mobileNo": params.mobileNo,
                "countryCode": params.countryCode,
                "defaultAddress": params.defaultAddress
            }
        };
   
        let options = { new: true };
   
        return this.findOneAndUpdate("users", query, update, options);
    }*/
        /**
         * @description this function is used for update address added by user
         */ /*
    updateAddress = async (params: UserRequest.EditAddress) => {
        let query: any = {};
        let update: any = {};
        query = { "_id": params.userData.userId, "addresses._id": params.addressId };
   
        update["$set"] = {
            "addresses.$.address": params.address,
            "addresses.$.addressType": params.addressType,
            "addresses.$.houseNo": params.houseNo,
            "addresses.$.landmark": params.landmark,
            "addresses.$.city": params.city,
            "addresses.$.coordinates": params.coordinates,
            "addresses.$.state": params.state,
            "addresses.$.pincode": params.pincode,
            "addresses.$.mobileNo": params.mobileNo,
            "addresses.$.countryCode": params.countryCode,
            "addresses.$.defaultAddress": params.defaultAddress
        };
   
        return this.updateOne("users", query, update, {});
    }*/
        /**
         * @description this function is used for update address added by user
         */
        this.updateDefaultAddress = async (params) => {
            let query = {};
            let update = {};
            query = { "_id": params.userData.userId, "addresses.defaultAddress": true };
            update["$set"] = {
                "addresses.$.defaultAddress": false
            };
            return this.updateMany("users", query, update, {});
        };
        /**
         * @description this function is used for get find users order
         */ /*
    findOrders = async (params: UserRequest.AddOrders) => {
        let query: any = {};
        query = { "_id": params.userId, "orders.storeId": params.storeId };
   
        return this.findOneLean("users", query, {}, {});
    }
   
    /**
     * @description this function is used for add orders completed by users
     */ /*
          addOrders = async (params: UserRequest.AddOrders) => {
              console.log("****||||||||User Order Updates count |||||**********");
              let query: any = {};
              let update: any = {};
              query._id = params.userId;
       
              update["$push"] = {
                  orders: {
                      "storeId": params.storeId,
                      "jMartId": params.jMartId,
                      "totalOrders": 1,
                      "totalReturns": 0,
                      "totalPurchase": 0,
                  }
              };
       
              let options = { new: true };
              return this.findOneAndUpdate("users", query, update, options);
          }*/
        /**
         * @description this function is used for update orders completed by user
         */
        this.updateOrders = async (params) => {
            console.log("****||||||||User Order Updates count |||||**********");
            let query = {};
            let update = {};
            query = { "_id": params.userId, "orders.storeId": params.storeId };
            update["$inc"] = {
                "orders.$.totalOrders": +1
            };
            return this.updateMany("users", query, update, {});
        };
        /**
         * @description this function is used for add purchase completed by user
         */ /*
    addPurchase = async (params: UserRequest.AddOrders) => {
        let query: any = {};
        let update: any = {};
        query._id = params.userId;
   
        update["$push"] = {
            orders: {
                "storeId": params.storeId,
                "jMartId": params.jMartId,
                "totalOrders": 0,
                "totalReturns": 0,
                "totalPurchase": 1,
            }
        };
   
        let options = { new: true };
        return this.findOneAndUpdate("users", query, update, options);
    }
   
    /**
     * @description this function is used for update purchase completed by user
     */
        this.updatePurchase = async (params) => {
            let query = {};
            let update = {};
            query = { "_id": params.userId, "orders.storeId": params.storeId };
            update["$inc"] = {
                "orders.$.totalPurchase": +1
            };
            return this.updateMany("users", query, update, {});
        };
        /**
         * @description this function is used for get the list of address added by user
         */ /*
    getAddress = async (params: TokenData) => {
        const query: any = {};
        query._id = params.userId;
        const options = { lean: true };
        const projection = { _id: 1, addresses: 1 };
        return this.findOne("users", query, projection, options, {});
    }
   
    /**
     * @description this function is used for delete address
     */
        this.deleteAddress = async (params, userData) => {
            let query = {};
            let update = {};
            query._id = userData.userId;
            update["$pull"] = {
                addresses: {
                    "_id": params.addressId,
                }
            };
            return this.updateOne("users", query, update, {});
        };
        /**
         * @description this function is used to update email status
         */
        this.updateVerifyEmail = async (userId) => {
            let query = {};
            let update = {};
            query._id = userId;
            update["$set"] = {
                "isEmailVerified": true,
                "verifyEmailToken": ""
            };
            return this.updateOne("users", query, update, {});
        };
    }
    async userDetails(params) {
        let query = {};
        query._id = params.userId;
        query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        let softProjection = { updatedAt: 0, password: 0, pushNotificationKey: 0 };
        let projection = Object.assign(Object.assign({}, softProjection), { address: 0, email: 0, fullMobileNo: 0, mobileNo: 0, facebookId: 0, googleId: 0, appleId: 0, isMobileVerified: 0, isEmailVerified: 0 });
        let options = {};
        // Save mongo requests when we don't need them
        if (params.userData._id === query._id) {
            // Clone existing data and overwrite what we don't want to give.
            return Object.assign(Object.assign({}, params.userData), softProjection);
        }
        return await this.findOneLean("users", query, projection, options);
    }
    /**
     * @function findUserByEmailOrMobileNo
     */
    async findUserByEmailOrMobileNo(params) {
        let query = {};
        if ((params.email && params.email !== "") && (params.mobileNo && params.mobileNo !== "")) {
            query["$or"] = [{ "email": params.email }, { "countryCode": params.countryCode, "mobileNo": params.mobileNo }];
        }
        else if (params.email && params.email !== "") {
            query.email = params.email;
        }
        else {
            query.countryCode = params.countryCode;
            query.mobileNo = params.mobileNo;
        }
        if (params.actionId && params.actionType) {
            query.action = { actionId: params.actionId, actionType: params.actionType };
        }
        query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        let options = { lean: true };
        return await this.findOne("users", query, {}, options, {});
    }
    /**
     * @function changePassword
     */
    async updateProfile(params) {
        let query = {};
        query._id = params.userId;
        let update = {};
        update["$set"] = {
            "email": params.email,
            "isEmailVerified": params.mailVerified,
            "name": params.name,
            "profilePicture": params.profilePicture
        };
        return await this.updateOne("users", query, update, {});
    }
    async updateProfileDetails(params) {
        let query = {};
        query._id = params.userId;
        return await this.findOneAndUpdate("users", query, params, { new: true });
    }
    async updateUserDetails(params, userData) {
        delete params.password;
        let query = {};
        query._id = userData._id;
        let update = {};
        update["$set"] = params;
        return await this.updateOne("users", query, update, {});
    }
    /**
     * @function changePassword
     */
    async updateSetting(params, tokenData) {
        let query = {};
        query._id = tokenData.userId;
        let update = {};
        update["$set"] = {
            "isPushNotification": params.isPushNotification,
        };
        return await this.updateOne("users", query, update, {});
    }
    /**
     * @function findUserByEmailOrMobileNo
     */
    async findUserEmail(params) {
        let query = {};
        query.email = params.email;
        query._id = { "$ne": new mongoose.Types.ObjectId(params.userId) };
        let options = { lean: true };
        return await this.findOne("users", query, {}, options, {});
    }
    /**
     * @function changePassword
     */ /*
async changePassword(params: ChangeForgotPasswordRequest | ChangePasswordRequest, tokenData: TokenData) {
    let query: any = {};
    query._id = tokenData.userId;

    let update = {};
    update["$set"] = {
        "hash": params.hash
    };

    return await this.updateOne("users", query, update, {});
}*/
    /**
     * @function findUserById
     */
    async findUserById(params) {
        let query = {};
        query._id = params._id;
        query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        if (params === null || params === void 0 ? void 0 : params.userType) {
            query.userType = params === null || params === void 0 ? void 0 : params.userType;
        }
        // let projection = { updatedAt: 0 };
        let projection = {};
        let options = { lean: true };
        return await this.findOne("users", query, projection, options, {});
    }
    /**
     * @function addOtp
     */
    async addOtp(params) {
        let query = {};
        let update = {};
        query._id = params.userId;
        update.action = { actionId: params.actionId, actionType: params.actionType };
        update.otp = params.otp;
        if (params.isForgotPassword) {
            update.isForgotPassword = params.isForgotPassword;
        }
        update.otpCreated = Date.now();
        return await this.updateOne("users", query, update, {});
    }
    /**
     * @function update otp verified
     */
    async updateMobileVerified(params) {
        let query = {};
        let update = {};
        query._id = params.userId;
        update.isMobileVerified = true;
        update.otp = "";
        update.otpCreated = 0;
        return await this.updateOne("users", query, update, {});
    }
    async updateActionVerified(params) {
        let query = {};
        let update = {};
        query._id = params.userId;
        if (params.actionType === config.CONSTANT.OTP_ACTION.VERIFY_MOBILE) {
            update.isMobileVerified = true;
        }
        else {
            update.action = { isActionVerified: true, actionType: params.actionType, actionId: params.actionId };
        }
        update.otp = "";
        update.otpCreated = 0;
        return await this.updateOne("users", query, update, {});
    }
    async updateVerifiedMobilenumber(params) {
        let query = {};
        let update = {};
        query._id = params.userId;
        update.mobileNo = params.mobileNo;
        update.countryCode = params.countryCode;
        update.fullMobileNo = params.countryCode + params.mobileNo;
        update.otp = "";
        update.otpCreated = 0;
        return await this.updateOne("users", query, update, {});
    }
    /**
     * @function update otp verified
     */
    async otpVerified(params) {
        let query = {};
        let update = {};
        query._id = params.userId;
        update.otp = "";
        update.otpCreated = 0;
        return await this.updateOne("users", query, update, {});
    }
    /**
     * @function signup
     */
    async signup(params) {
        if (params.countryCode && params.mobileNo) {
            params.fullMobileNo = params.countryCode + params.mobileNo;
        }
        if (params.address) {
            params.addresses = [params.address];
            delete params.address;
        }
        params.created = Date.now();
        return await this.save("users", params);
    }
    async updateSignup(params, userId) {
        let query = {};
        query._id = userId;
        if (params.countryCode && params.mobileNo) {
            params.fullMobileNo = params.countryCode + params.mobileNo;
        }
        if (params.address) {
            params.addresses = [params.address];
            delete params.address;
        }
        params.created = Date.now();
        return await this.updateOne("users", query, params, {});
    }
    async updateUser(update, userData) {
        delete update.password;
        return await this.updateOne('users', { _id: userData._id }, update, {});
    }
    async getUserByMobileNo(params) {
        try {
            const query = {};
            query.mobileNo = params.mobileNo;
            query.countryCode = params.countryCode;
            query.status = { $ne: config.CONSTANT.STATUS.DELETED };
            if (params === null || params === void 0 ? void 0 : params.userType) {
                query.userType = params.userType;
            }
            return await this.findOne('users', query, {}, {}, {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async clientSignup(params) {
        return await this.save("users", {
            countryCode: params.countryCode,
            mobileNo: params.mobileNo,
            fullMobileNo: params.countryCode + params.mobileNo,
            userType: userModel_1.UserType.client,
        });
    }
    async getUserByEmail(params) {
        try {
            const query = {};
            query.email = params.email;
            query.status = { $ne: config.CONSTANT.STATUS.DELETED };
            return await this.findOne('users', query, {}, {}, {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async createUser(params) {
        try {
            params.otpCreated = new Date();
            return await this.save("users", params);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async modifyUser(params) {
        try {
            const query = {};
            query._id = params.userId;
            params.otpCreated = new Date();
            return await this.findOneAndUpdate("users", query, params, {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async finishStudentSignup(params) {
        try {
            let query = {};
            query._id = params.userData._id;
            let categories = params.categories;
            const promiseCategories = categories.map(async (element) => {
                let item = await this.findOne('categories', { title: element }, {}, {}, {});
                if (!item) {
                    item = Promise.reject(userConstant_1.MESSAGES.ERROR.INVALID_CATEGORY);
                }
                else {
                    item = item.id;
                }
                return item;
            });
            categories = await Promise.all(promiseCategories);
            return await this.updateOne("users", query, {
                services: categories,
                status: config.CONSTANT.STATUS.ACTIVE
            }, {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
     * @function checkSocialId
     */
    async checkSocialId(params) {
        let query = {};
        if (params.socialLoginType === config.CONSTANT.SOCIAL_LOGIN_TYPE.FACEBOOK) {
            query.facebookId = params.socialId;
        }
        else if (params.socialLoginType === config.CONSTANT.SOCIAL_LOGIN_TYPE.GOOGLE) {
            query.googleId = params.socialId;
        }
        else if (params.socialLoginType === config.CONSTANT.SOCIAL_LOGIN_TYPE.APPLE) {
            query.appleId = params.socialId;
        }
        query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        let options = { lean: true };
        return await this.findOne("users", query, {}, options, {});
    }
    /**
     * @function socialSignup
     */
    async socialSignup(params) {
        if (params.socialLoginType === config.CONSTANT.SOCIAL_LOGIN_TYPE.FACEBOOK) {
            params.facebookId = params.socialId;
            params.isFacebookLogin = true;
            params.isEmailVerified = true;
        }
        else if (params.socialLoginType === config.CONSTANT.SOCIAL_LOGIN_TYPE.APPLE) {
            params.appleId = params.socialId;
            params.isAppleLogin = true;
            params.isEmailVerified = true;
        }
        else {
            params.googleId = params.socialId;
            params.isGoogleLogin = true;
            params.isEmailVerified = true;
        }
        if (params.countryCode && params.mobileNo) {
            params.fullMobileNo = params.countryCode + params.mobileNo;
        }
        params.created = Date.now();
        return await this.save("users", params);
    }
    /**
     * @function socialSignupUpdate to merge account
     */
    async socialSignupUpdate(params) {
        let query = {};
        query._id = params.userId;
        let update = {};
        if (params.socialLoginType === config.CONSTANT.SOCIAL_LOGIN_TYPE.FACEBOOK) {
            update["$set"] = {
                "facebookId": params.socialId,
                "isFacebookLogin": true,
                "isEmailVerified": true
            };
        }
        else if (params.socialLoginType === config.CONSTANT.SOCIAL_LOGIN_TYPE.APPLE) {
            update["$set"] = {
                "appleId": params.socialId,
                "isAppleLogin": true,
                "isEmailVerified": true
            };
        }
        else {
            update["$set"] = {
                "googleId": params.socialId,
                "isGoogleLogin": true,
                "isEmailVerified": true
            };
        }
        return await this.updateOne("users", query, update, {});
    }
    /**
     * @function addForgotToken
     */
    async addForgotToken(params) {
        let query = {};
        query._id = params.userId;
        let update = {};
        update["$set"] = {
            "isForgotPassword": true
        };
        return await this.updateOne("users", query, update, {});
    }
    /**
     * @function emptyForgotToken
     */
    async emptyForgotToken(params) {
        let query = {};
        if (params.userId) {
            query._id = params.userId;
        }
        let update = {};
        update["$unset"] = {
            "isForgotPassword": false,
            "action": {}
        };
        return await this.updateOne("users", query, update, {});
    }
    /**
     * @function changeForgotPassword
     */
    async changeForgotPassword(params) {
        let query = {};
        query._id = params.userId;
        let queryData = {
            "hash": params.hash,
            "isForgotPassword": false,
            "action": {}
        };
        if (params.salt) {
            queryData.salt = params.salt;
        }
        let update = {};
        update["$set"] = queryData;
        let options = { new: true };
        return await this.findOneAndUpdate("users", query, update, options);
    }
    /**
     * @function userListWithDetails
     */
    async userListWithDetails(params) {
        let { userId } = params;
        // let storeId;
        const match = {};
        const aggregate = [];
        match["_id"] = new mongoose.Types.ObjectId(userId);
        aggregate.push({ "$match": match });
        let condtion = {};
        if (params.storeId) {
            condtion = { $eq: ["$$this.storeId", params.storeId] };
        }
        else if (params.jmartId) {
            condtion = { $eq: ["$$this.jMartId", params.jmartId] };
        }
        const project = {
            sno: 1,
            name: 1,
            mobileNo: 1,
            status: 1,
            created: 1,
            avgRating: 1,
            storeId: 1,
            jMartId: 1,
            addresses: 1,
            totalPurchase: {
                $reduce: {
                    input: "$orders",
                    initialValue: 0,
                    in: {
                        $cond: {
                            if: condtion,
                            then: { "$add": ["$$value", "$$this.totalPurchase"] },
                            else: "$$value"
                        }
                    }
                }
            },
            totalOrders: {
                $reduce: {
                    input: "$orders",
                    initialValue: 0,
                    in: {
                        $cond: {
                            if: condtion,
                            then: { "$add": ["$$value", "$$this.totalOrders"] },
                            else: "$$value"
                        }
                    }
                }
            },
            totalReturns: {
                $reduce: {
                    input: "$orders",
                    initialValue: 0,
                    in: {
                        $cond: {
                            if: condtion,
                            then: { "$add": ["$$value", "$$this.totalReturns"] },
                            else: "$$value"
                        }
                    }
                }
            }
        };
        aggregate.push({ "$project": project });
        return await this.getAllDoc("users", aggregate);
    }
    /**
     * @function userList
     */
    async userList(params) {
        let { pageNo, limit, searchKey, sortBy, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (searchKey) {
            match["$or"] = [
                { "name": { "$regex": searchKey, "$options": "mi" } },
                { "email": { "$regex": searchKey, "$options": "mi" } }
            ];
        }
        if (status) {
            match["$and"] = [{ status: status }, { status: { "$ne": config.CONSTANT.STATUS.DELETED } }];
        }
        else {
            match.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        }
        if (fromDate && !toDate) {
            match.created = { "$gte": fromDate };
        }
        if (toDate && !fromDate) {
            match.created = { "$lte": toDate };
        }
        if (fromDate && toDate) {
            match.created = { "$gte": fromDate, "$lte": toDate };
        }
        aggPipe.push({ "$match": match });
        let project = {
            _id: 1, name: 1, email: 1, countryCode: 1, mobileNo: 1, dob: 1, gender: 1,
            created: 1, status: 1
        };
        aggPipe.push({ "$project": project });
        let sort = {};
        if (sortBy && sortOrder) {
            if (sortBy === "name") {
                sort = { "name": sortOrder };
            }
            else if (sortBy === "dob") {
                sort = { "dob": sortOrder };
            }
            else {
                sort = { "created": sortOrder };
            }
        }
        else {
            sort = { "created": -1 };
        }
        aggPipe.push({ "$sort": sort });
        return await this.paginateWithNextHit("users", aggPipe, limit, pageNo);
    }
    /**
     * @function exportUser
     */
    async exportUser(params) {
        let { searchKey, sortBy, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (searchKey) {
            match["$or"] = [
                { "name": { "$regex": searchKey, "$options": "mi" } },
                { "email": { "$regex": searchKey, "$options": "mi" } }
            ];
        }
        if (status) {
            match["$and"] = [{ status: status }, { "$ne": config.CONSTANT.STATUS.DELETED }];
        }
        else {
            match.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        }
        if (fromDate && !toDate) {
            match.created = { "$gte": fromDate };
        }
        if (toDate && !fromDate) {
            match.created = { "$lte": toDate };
        }
        if (fromDate && toDate) {
            match.created = { "$gte": fromDate, "$lte": toDate };
        }
        aggPipe.push({ "$match": match });
        let project = {
            _id: 1, name: 1, email: 1, countryCode: 1, mobileNo: 1, dob: 1, gender: 1,
            created: 1, status: 1
        };
        aggPipe.push({ "$project": project });
        let sort = {};
        if (sortBy && sortOrder) {
            if (sortBy === "name") {
                sort = { "name": sortOrder };
            }
            else if (sortBy === "dob") {
                sort = { "dob": sortOrder };
            }
            else {
                sort = { "created": sortOrder };
            }
        }
        else {
            sort = { "created": -1 };
        }
        aggPipe.push({ "$sort": sort });
        return await this.aggregate("users", aggPipe, {});
    }
    /**
     * @function userListWithElasticSearch
     */
    async userListWithElasticSearch(params) {
        let { pageNo, limit, searchKey, sortBy, sortOrder, status, fromDate, toDate } = params;
        let payload = {};
        let query = {};
        query["bool"] = {};
        let query1 = {
            "must_not": {
                "term": { "status": config.CONSTANT.STATUS.DELETED }
            }
        };
        query["bool"] = Object.assign({}, query1);
        let query2 = {};
        if (searchKey) {
            query2 = {
                "must": {
                    "query_string": {
                        "query": `*${searchKey}*`,
                        "fields": ["name", "email"]
                    }
                }
            };
            query["bool"] = Object.assign(Object.assign({}, query["bool"]), query2);
        }
        let filter = [];
        if (status) {
            filter.push({ "term": { "status": status } });
        }
        if (fromDate && !toDate) {
            filter.push({ "range": { "created": { "gte": fromDate } } });
        }
        if (toDate && !fromDate) {
            filter.push({ "range": { "created": { "lte": toDate } } });
        }
        if (toDate && fromDate) {
            filter.push({ "range": { "created": { "gte": fromDate, "lte": toDate } } });
        }
        let query3 = {};
        if (status || fromDate || toDate) {
            query3 = {
                "filter": {
                    "bool": {
                        "must": filter
                    }
                }
            };
            query["bool"] = Object.assign(Object.assign({}, query["bool"]), query3);
        }
        let sort = [];
        if (sortBy && sortOrder) {
            sortOrder = sortOrder === 1 ? "asc" : "desc";
            if (sortBy === "name") {
                sort.push({ "name": { "order": sortOrder } });
            }
            else if (sortBy === "dob") {
                sort.push({ "dob": { "order": sortOrder } });
            }
            else {
                sort.push({ "created": { "order": sortOrder } });
            }
        }
        else {
            sort.push({ "created": { "order": "desc" } });
        }
        payload["query"] = Object.assign({}, query);
        if (pageNo && limit) {
            payload["from"] = (pageNo - 1) * limit;
            payload["size"] = limit;
        }
        payload["_source"] = ["name", "email", "countryCode", "mobileNo", "dob", "gender", "status", "created"];
        payload["sort"] = sort;
        return await {}; // elasticSearch.searchWithDSL("admin_egreen", "users", payload);
    }
    /**
     * @function blockUnblock
     */
    async blockUnblock(params) {
        let query = {};
        query["_id"] = new mongoose.Types.ObjectId(params.userId);
        let update = {};
        update["$set"] = {
            "status": params.status
        };
        let options = { new: true };
        return await this.findOneAndUpdate("users", query, update, options);
    }
    /**
     * @function multiBlockUnblock
     */
    async multiBlockUnblock(params) {
        let query = {};
        query._id = params.userId;
        let update = {};
        update["$set"] = {
            "status": params.status
        };
        let options = { new: true };
        return await this.findOneAndUpdate("users", query, update, options);
    }
    /**
     * @function deleteUser
     */
    async deleteUser(params) {
        let query = {};
        query._id = params.userId;
        let update = {};
        update["$set"] = {
            "status": config.CONSTANT.STATUS.DELETED
        };
        let options = { new: true };
        return await this.findOneAndUpdate("users", query, update, options);
    }
    /**
     * @function addUser
     */
    async addUser(params) {
        if (params.countryCode && params.mobileNo) {
            params.fullMobileNo = params.countryCode + params.mobileNo;
        }
        params.created = Date.now();
        return await this.save("users", params);
    }
    // /**
    //  * @function updateUser
    //  */
    // async updateUser(params) {
    // 	let query: any = {};
    // 	query["$or"] = [{ "email": params.email }, { "countryCode": params.countryCode, "mobileNo": params.mobileNo }];
    // 	query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
    // 	let set = {};
    // 	let unset = {};
    // 	let update = {};
    // 	update["$set"] = set;
    // 	let fieldsToFill = ["name","dob", "age", "gender"];
    // 	set = appUtils.setInsertObject(params, set, fieldsToFill);
    // 	unset = appUtils.unsetInsertObject(params, unset, fieldsToFill);
    // 	if (!_.isEmpty(unset)) {
    // 		update["$unset"] = unset;
    // 	}
    // 	let options = { new: true };
    // 	return await this.findOneAndUpdate("users", query, update, options);
    // }
    /**
     * @function contactSyncing
     */
    async contactSyncing(params) {
        let query = {};
        query["$or"] = [{ "fullMobileNo": params.mobileNo }, { "mobileNo": params.mobileNo }];
        query._id = { "$not": { "$eq": params.userId } };
        query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        return await this.findOne("users", query, {}, {}, {});
    }
    /**
     * @function updateHawkerRating
     */
    async updateUserRating(params) {
        let query = {};
        let update = {};
        query._id = params.userId;
        update["$set"] = {
            "avgRating": params.avgRating
        };
        return await this.updateOne("users", query, update, {});
    }
    /**
     * @function topUserList
     */
    async topUserList(params) {
        const aggregation = [];
        const match = {};
        if (params.fromDate && !params.toDate) {
            match["created"] = { "$gte": params.fromDate };
        }
        if (params.toDate && !params.fromDate) {
            match["created"] = { "$lte": params.toDate };
        }
        if (params.fromDate && params.toDate) {
            match["created"] = { "$gte": params.fromDate, "$lte": params.toDate };
        }
        aggregation.push({ "$match": match });
        const storeId = new mongoose.Types.ObjectId(params.storeId);
        const jmartId = new mongoose.Types.ObjectId(params.jmartId);
        let condtion = {};
        if (params.storeId && !params.jmartId) {
            condtion = { $eq: ["$$this.storeId", storeId] };
        }
        else if (params.jmartId && !params.storeId) {
            condtion = { $eq: ["$$this.jMartId", jmartId] };
        }
        else if (params.jmartId && params.storeId) {
            condtion = { $and: [{ $eq: ["$$this.storeId", storeId] }, { $eq: ["$$this.jMartId", jmartId] }] };
        }
        const project = {
            name: 1, mobileNo: 1, rating: 1, profilePicture: 1,
            totalPurchase: {
                $reduce: {
                    input: "$orders",
                    initialValue: 0,
                    in: {
                        $cond: {
                            if: condtion,
                            then: { "$add": ["$$value", "$$this.totalPurchase"] },
                            else: "$$value"
                        }
                    }
                }
            },
            totalOrders: {
                $reduce: {
                    input: "$orders",
                    initialValue: 0,
                    in: {
                        $cond: {
                            if: condtion,
                            then: { "$add": ["$$value", "$$this.totalOrders"] },
                            else: "$$value"
                        }
                    }
                }
            },
        };
        aggregation.push({ "$project": project });
        aggregation.push({
            "$addFields": {
                total: {
                    "$cond": {
                        "if": { "$eq": ["$totalOrders", 0] },
                        then: 0, else: { "$divide": ["$totalPurchase", "$totalOrders"] }
                    }
                }
            }
        });
        const sort = { "total": -1 };
        aggregation.push({ "$sort": sort });
        const limit = 5;
        aggregation.push({ "$limit": limit });
        return await this.aggregate("users", aggregation, {});
    }
    /**
     * @function totalUser
     */
    async totalUser(params) {
        return await this.countDocuments("users", {});
    }
    /**
     * @description Update the wallet amount
     */
    async updateWallet(id, amount) {
        const query = { _id: new mongoose.Types.ObjectId(id) };
        const update = {};
        update["$inc"] = { wallet: +amount };
        return await this.findOneAndUpdate("users", query, update, {});
    }
    /**
     * @description Update the wallet amount
     */
    async updateReturn(storeId, userId) {
        const query = { _id: new mongoose.Types.ObjectId(userId) };
        const update = {};
        update["$inc"] = { "orders.$[i].totalReturns": 1 };
        const options = {};
        options["arrayFilters"] = [{ "i.storeId": new mongoose.Types.ObjectId(storeId) }];
        return await this.findOneAndUpdate("users", query, update, options);
    }
    /**
     * @description Get User Wallet Amount
     */
    async getUserWalletAmount(id) {
        try {
            const query = { _id: new mongoose.Types.ObjectId(id) };
            const project = { _id: 1, wallet: 1 };
            const userData = await this.findOne("users", query, project, {}, {});
            return userData;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
     * @function userListEgreen
     */
    async userListEgreen(params) {
        try {
            let { pageNo, limit, searchKey, sortBy, sortOrder, status, fromDate, toDate, rating, fromOrders, toOrders } = params;
            const aggregation = [];
            const match = {};
            if (searchKey) {
                match["$or"] = [
                    { "name": { "$regex": searchKey, "$options": "mi" } },
                    { "mobileNo": { "$regex": searchKey, "$options": "mi" } },
                    { "sno": { "$regex": searchKey, "$options": "mi" } }
                ];
            }
            if (status) {
                match["$and"] = [{ "status": status }, { "status": { "$ne": config.CONSTANT.STATUS.DELETED } }];
            }
            else {
                match["status"] = { "$ne": config.CONSTANT.STATUS.DELETED };
            }
            if (rating) {
                match["rating"] = { "$eq": rating };
            }
            if (fromDate && !toDate) {
                match["created"] = { "$gte": fromDate };
            }
            else if (toDate && !fromDate) {
                match["created"] = { "$lte": toDate };
            }
            else if (fromDate && toDate) {
                match["created"] = { "$gte": fromDate, "$lte": toDate };
            }
            aggregation.push({ "$match": match });
            const condtion = {};
            const project = {
                _id: 1,
                customer: {
                    name: "$name",
                    email: "$email",
                    countryCode: "$countryCode",
                    mobileNo: "$mobileNo",
                    dob: "$dob",
                    gender: "$gender",
                    avgRating: "$avgRating",
                    created: "$created",
                    status: "$status",
                    sno: "$sno",
                    addressCount: { $cond: { if: { $isArray: "$addresses" }, then: { $size: "$addresses" }, else: 0 } },
                    totalPurchase: {
                        $reduce: {
                            input: "$orders",
                            initialValue: 0,
                            in: {
                                $cond: {
                                    if: condtion,
                                    then: { "$add": ["$$value", "$$this.totalPurchase"] },
                                    else: "$$value"
                                }
                            }
                        }
                    },
                    totalOrders: {
                        $reduce: {
                            input: "$orders",
                            initialValue: 0,
                            in: {
                                $cond: {
                                    if: condtion,
                                    then: { "$add": ["$$value", "$$this.totalOrders"] },
                                    else: "$$value"
                                }
                            }
                        }
                    },
                    totalReturns: {
                        $reduce: {
                            input: "$orders",
                            initialValue: 0,
                            in: {
                                $cond: {
                                    if: condtion,
                                    then: { "$add": ["$$value", "$$this.totalReturns"] },
                                    else: "$$value"
                                }
                            }
                        }
                    }
                }
            };
            aggregation.push({ "$project": project });
            const match1 = {};
            if ((toOrders && fromOrders) || (toOrders === 0 && fromOrders === 0)) {
                match1["customer.totalOrders"] = { "$gte": fromOrders, "$lte": toOrders };
            }
            else if ((fromOrders || fromOrders === 0) && !toOrders) {
                match1["customer.totalOrders"] = { "$gte": fromOrders };
            }
            else if ((toOrders || toOrders === 0) && !fromOrders) {
                match1["customer.totalOrders"] = { "$lte": toOrders };
            }
            aggregation.push({ "$match": match1 });
            let sort = {};
            if (sortBy && sortOrder) {
                if (sortBy === "name") {
                    sort = { "customer.name": sortOrder };
                }
                else if (sortBy === "orders") {
                    sort = { "customer.totalOrders": sortOrder };
                }
                else if (sortBy === "totalAddress") {
                    sort = { "customer.addressCount": sortOrder };
                }
                else if (sortBy === "purchases") {
                    sort = { "customer.totalPurchase": sortOrder };
                }
                else {
                    sort = { "customer.created": sortOrder };
                }
            }
            else {
                sort = { "customer.created": -1 };
            }
            aggregation.push({ "$sort": sort });
            return this.paginateWithNextHit("users", aggregation, limit, pageNo);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
     * @function userLoginCount
     */
    async userLoginCount() {
        try {
            const aggregation = [];
            const match = {};
            match["status"] = { "$ne": config.CONSTANT.STATUS.DELETED };
            aggregation.push({ "$match": match });
            const facet = {
                google: [{ "$match": { isGoogleLogin: { "$eq": true } } }, { "$count": "total" }],
                facebook: [{ "$match": { isFacebookLogin: { "$eq": true } } }, { "$count": "total" }],
                apple: [{ "$match": { isAppleLogin: { "$eq": true } } }, { "$count": "total" }],
                signup: [{ "$match": { isGoogleLogin: { "$ne": true }, isAppleLogin: { "$ne": true }, isFacebookLogin: { "$ne": true } } }, { "$count": "total" }]
            };
            aggregation.push({ "$facet": facet });
            let result = await this.getAllDoc("users", aggregation);
            result = result[0];
            result.google = result.google[0] ? result.google[0].total : 0;
            result.facebook = result.facebook[0] ? result.facebook[0].total : 0;
            result.apple = result.apple[0] ? result.apple[0].total : 0;
            result.signup = result.signup[0] ? result.signup[0].total : 0;
            result.total = result.signup + result.facebook + result.google + result.apple;
            return result;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getAllActiveStudent(params) {
        try {
            const aggPipe = [];
            const match = {};
            match.userType = { $eq: config.CONSTANT.USER_TYPES.student };
            match.status = config.CONSTANT.STATUS.ACTIVE;
            aggPipe.push({ $match: match });
            return await this.aggregate("users", aggPipe, {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.UserDao = UserDao;
exports.userDao = new UserDao();
//# sourceMappingURL=userDao.js.map