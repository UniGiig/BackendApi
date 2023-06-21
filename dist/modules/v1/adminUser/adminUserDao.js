"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminUserDao = exports.AdminUserDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
const config = require("../../../config");
const appUtils = require("../../../utils/appUtils");
class AdminUserDao extends BaseDao_1.BaseDao {
    async createAdmin(params) {
        params.created = Date.now();
        if (params.password) {
            params.salt = appUtils.genRandomString(config.SERVER.SALT_ROUNDS);
            params.hash = appUtils.encryptHashPassword(params.password, params.salt);
        }
        return await this.save("admins", params);
    }
    /**
     * @function changePassword
     */
    async changePassword(params) {
        let query = {};
        query._id = params.userData.userId;
        let update = {};
        update["$set"] = {
            "hash": params.hash
        };
        return await this.updateOne("admins", query, update, {});
    }
    /**
     * @function findEmployeeById
     */
    async findEmployeeById(params) {
        let query = {};
        query._id = params.userId;
        query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        let projection = { updatedAt: 0 };
        let options = { new: true, lean: true };
        return await this.findOne("admins", query, projection, options, {});
    }
    async findDemoByEmployeeId(params) {
        let query = {};
        query.employeeId = params.userId;
        query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        let projection = { updatedAt: 0 };
        return await this.findOne("admins", query, projection, {}, {});
    }
    async findUserByEmployeeId(params) {
        let query = {};
        if (params.employeeId) {
            query["$or"] = [{ "employeeId": params.employeeId }, { "countryCode": params.countryCode, "mobileNo": params.mobileNo }];
        }
        else {
            query["$and"] = [{ "countryCode": params.countryCode, "mobileNo": params.mobileNo }];
        }
        query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        let options = { lean: true };
        return await this.findOne("admins", query, {}, options, {});
    }
    async isEmailExists(params) {
        try {
            const email = params.email.trim().toLocaleLowerCase();
            return await this.findOne("admins", { email, adminLevel: "admin" }, {}, {}, {});
        }
        catch (err) {
            console.log(err);
            //return Promise.reject(err);
        }
    }
    /**
     * @function getDemoById By employee Id
     */
    async getAdminByEmail(params) {
        let query = {};
        query = { "email": params.email };
        query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        // query.adminType = "j_mart";
        // query.adminLevel = "admin";
        let options = { lean: true };
        return await this.findOne("admins", query, {}, options, {});
    }
    async getAdminById(params) {
        let query = {};
        query = { "_id": params.userId };
        query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        let options = { lean: true };
        return await this.findOne("admins", query, {}, options, {});
    }
    /**
     * @function findDemoUser By Unique UID
     */
    async findUserByMobile(params) {
        let query = {};
        query["$and"] = [{ "_id": { "$ne": params.userId }, "countryCode": params.countryCode, "mobileNo": params.mobileNo }];
        query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        let options = { lean: true };
        return await this.findOne("admins", query, {}, options, {});
    }
    /**
     * @function findUserById
     */
    async addOtp(params) {
        let query = {};
        let update = {};
        query._id = params.userId;
        update["$set"] = {
            "isForgotPassword": true,
            "otp": params.otp,
            "otpCreated": Date.now()
        };
        return await this.updateOne("admins", query, update, {});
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
            "forgotToken": ""
        };
        return await this.updateOne("admins", query, update, {});
    }
    async findAdminById(params) {
        let query = {};
        query._id = params.userData.userId;
        query.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        let options = { lean: true };
        return await this.findOne("admins", query, {}, options, {});
    }
    async addForgotToken(params) {
        try {
            let query = {};
            query._id = params.userId;
            let update = {};
            update["$set"] = {
                "isForgotPassword": true,
                "forgotToken": params.forgotToken
            };
            return await this.updateOne("admins", query, update, {});
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    async otpVerified(params) {
        let query = {};
        let update = {};
        query._id = params.employeeId;
        update.otp = "";
        update.otpCreated = 0;
        return await this.updateOne("admins", query, update, {});
    }
    async userList(params) {
        let { pageNo, limit, searchKey, sortBy, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (searchKey) {
            match["$or"] = [
                { "name": { "$regex": searchKey, "$options": "-i" } },
                { "mobileNo": { "$regex": searchKey, "$options": "-i" } },
                { "email": { "$regex": searchKey, "$options": "-i" } }
            ];
        }
        if (status) {
            match["$and"] = [{ status: status }, { status: { "$ne": config.CONSTANT.STATUS.DELETED } }];
        }
        else {
            match.status = { "$in": [config.CONSTANT.STATUS.ACTIVE, config.CONSTANT.STATUS.INACTIVE, config.CONSTANT.STATUS.BLOCKED] };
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
            password: 0,
            salt: 0,
            hash: 0,
            action: 0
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
    async findUserByToken(params) {
        return this.findOne("admins", { "forgotToken": params.token }, {}, {}, {});
    }
}
exports.AdminUserDao = AdminUserDao;
exports.adminUserDao = new AdminUserDao();
//# sourceMappingURL=adminUserDao.js.map