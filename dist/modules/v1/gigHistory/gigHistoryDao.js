"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigHistoryDao = exports.GigHistoryDao = void 0;
const base_1 = require("../base");
class GigHistoryDao extends base_1.BaseDao {
    async addGigHistory(params) {
        return await this.save("gigs", Object.assign(Object.assign({}, params), { userData: undefined, userId: params.userData._id }));
    }
}
exports.GigHistoryDao = GigHistoryDao;
exports.gigHistoryDao = new GigHistoryDao();
//# sourceMappingURL=gigHistoryDao.js.map