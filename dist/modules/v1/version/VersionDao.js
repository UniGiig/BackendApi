"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.versionDao = exports.VersionDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
const config = require("../../../config");
class VersionDao extends BaseDao_1.BaseDao {
    /**
     * @function addVersion
     */
    async addVersion(params) {
        params.created = Date.now();
        return await this.save("versions", params);
    }
    /**
     * @function versionList
     */
    async versionList(params) {
        let { pageNo, limit, searchKey, sortBy, sortOrder } = params;
        let aggPipe = [];
        let match = {};
        match.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        if (searchKey) {
            match["$or"] = [
                { "name": { "$regex": searchKey, "$options": "-i" } },
                { "title": { "$regex": searchKey, "$options": "-i" } }
            ];
        }
        aggPipe.push({ "$match": match });
        let sort = {};
        if (sortBy && sortOrder) {
            if (sortBy === "name") {
                sort = { "name": sortOrder };
            }
            else if (sortBy === "title") {
                sort = { "title": sortOrder };
            }
            else {
                sort = { "created": sortOrder };
            }
        }
        else {
            sort = { "created": -1 };
        }
        aggPipe.push({ "$sort": sort });
        return await this.paginate("versions", aggPipe, limit, pageNo);
    }
    /**
     * @function deleteVersion
     */
    async deleteVersion(params) {
        let query = {};
        query._id = params.versionId;
        let update = {};
        update["$set"] = {
            "status": config.CONSTANT.STATUS.DELETED
        };
        return await this.updateOne("versions", query, update, {});
    }
    /**
     * @function versionDetails
     */
    async versionDetails(params) {
        let query = {};
        query._id = params.versionId;
        return await this.findOne("versions", query, {}, {}, {});
    }
    /**
     * @function editVersion
     */
    async editVersion(params) {
        let query = {};
        query._id = params.versionId;
        let update = {};
        update["$set"] = params;
        return await this.updateOne("versions", query, update, {});
    }
    async changeStatus(deviceType, status) {
        let dataToUpdate = {};
        let criteria = {
            platform: deviceType
        };
        dataToUpdate["updatedAt"] = +new Date();
        dataToUpdate["currentVersion"] = status;
        console.log(dataToUpdate, criteria);
        return await this.update("versions", criteria, dataToUpdate, { new: true });
    }
    /**
     * @description checkVersion of app
     * @param params
     */
    async checkVersion(criteria) {
        return await this.findOne("versions", criteria, {}, {}, {});
    }
    // Check latest version
    async checkCurrentVersion(platform) {
        let criteria = {
            currentVersion: true,
            platform: platform
        };
        return await this.findOneLean("versions", criteria, { _id: 0, updatedAt: 0 }, {});
    }
    async getMaintenanceDetails(platform) {
        let criteria = {
            status: config.CONSTANT.STATUS.ACTIVE,
            platform: platform
        };
        return await this.findOne("settings", criteria, { _id: 0, updatedAt: 0 }, {}, {});
    }
}
exports.VersionDao = VersionDao;
exports.versionDao = new VersionDao();
//# sourceMappingURL=VersionDao.js.map