"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginHistoryDao = exports.LoginHistoryDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
class LoginHistoryDao extends BaseDao_1.BaseDao {
    /**
     * @function findDeviceLastLogin
     */
    async findDeviceLastLogin(params) {
        let query = {};
        query.userId = params.userId;
        if (params.deviceId) {
            query.deviceId = params.deviceId;
        }
        query.isLogin = false;
        let projection = { lastLogin: 1 };
        let options = { lean: true };
        let response = await this.find("login_histories", query, projection, options, {}, {}, {});
        return response.length ? response[response.length - 1].lastLogin : Date.now();
    }
    /**
     * @function createUserLoginHistory
     */
    async createUserLoginHistory(params) {
        params.isLogin = true;
        params.created = Date.now();
        return await this.save("login_histories", params);
    }
    /**
     * @function removeDeviceById
     */
    async removeDeviceById(params) {
        let query = {};
        query.userId = params.userId;
        if (params.deviceId) {
            query.deviceId = params.deviceId;
        }
        query.isLogin = true;
        let update = {};
        update["$set"] = {
            "isLogin": false,
            "lastLogin": Date.now()
        };
        update["$unset"] = { deviceToken: "", arn: "", refreshToken: "" };
        let options = { multi: true };
        return await this.updateMany("login_histories", query, update, options);
    }
    /**
     * @function findDeviceById
     */
    async findDeviceById(params) {
        let query = {};
        query.deviceId = params.deviceId;
        query.userId = params.userId;
        if (params.salt) {
            query.salt = params.salt;
        }
        query.isLogin = true;
        let projection = { salt: 1, refreshToken: 1, lastLogin: 1 };
        let options = { lean: true };
        return await this.findOne("login_histories", query, projection, options, {});
    }
    /**
     * @function updateRefreshToken
     */
    async updateDeviceToken(params) {
        let query = {};
        query.userId = params.userId;
        query.isLogin = true;
        let update = {};
        update["$set"] = {
            "deviceToken": params.deviceToken,
            "deviceId": params.deviceId
        };
        return await this.updateOne("login_histories", query, update, {});
    }
    /**
     * @function updateRefreshToken
     */
    async updateRefreshToken(params) {
        let query = {};
        query.deviceId = params.deviceId;
        query.userId = params.userId;
        query.isLogin = true;
        let update = {};
        update["$set"] = {
            "refreshToken": params.refreshToken
        };
        return await this.updateOne("login_histories", query, update, {});
    }
    /**
     * @function getAllDeviceToken
     * @description get all the device token for particular user id
     */
    async getAllDeviceToken(userId) {
        console.log(".......................id", userId);
        const query = {};
        query["userId"] = { "$in": userId };
        query["isLogin"] = { "$eq": true };
        const projection = {};
        projection["deviceToken"] = 1;
        return await this.find("login_histories", query, projection, {}, {}, {}, {});
    }
}
exports.LoginHistoryDao = LoginHistoryDao;
exports.loginHistoryDao = new LoginHistoryDao();
//# sourceMappingURL=LoginHistoryDao.js.map