"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.homeDao = exports.HomeDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
class HomeDao extends BaseDao_1.BaseDao {
    async getHomeData(params) {
        return await this.findOneLean("homes", {}, {}, {});
    }
    async addSetting(params) {
        return await this.save("homes", params);
    }
}
exports.HomeDao = HomeDao;
exports.homeDao = new HomeDao();
//# sourceMappingURL=homeDao.js.map