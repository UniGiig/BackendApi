"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.settingDao = exports.SettingDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
const config = require("../../../config");
class SettingDao extends BaseDao_1.BaseDao {
    /**
     * @function addVersion
     */
    async addSetting(params) {
        params.created = Date.now();
        return await this.save("settings", params);
    }
    async getMaintenaceByPlatform(params) {
        return await this.findOneLean("settings", { "settingType": params.settingType, "platform": params.platform }, {}, {});
    }
    async getMaintenanceDetails(platform) {
        let criteria = {
            status: config.CONSTANT.STATUS.ACTIVE,
            platform: platform
        };
        return await this.findOne("settings", criteria, { _id: 0, updatedAt: 0 }, {}, {});
    }
}
exports.SettingDao = SettingDao;
exports.settingDao = new SettingDao();
//# sourceMappingURL=settingDao.js.map