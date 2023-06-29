"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigDao = exports.GigDao = void 0;
const base_1 = require("../base");
class GigDao extends base_1.BaseDao {
    async addGig(params) {
        this.save("gigs", params);
    }
    async getAllGigs(params) {
        return await this.findLean('gigs', {}, {}, {});
    }
}
exports.GigDao = GigDao;
exports.gigDao = new GigDao();
//# sourceMappingURL=gigDao.js.map