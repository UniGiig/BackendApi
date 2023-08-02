"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.savedGigDao = exports.SavedGigDao = void 0;
const base_1 = require("../base");
class SavedGigDao extends base_1.BaseDao {
    async saveGig(params) {
        await this.save('savedGigs', {
            userId: params.userData._id,
            gigId: params.gigId
        });
    }
}
exports.SavedGigDao = SavedGigDao;
exports.savedGigDao = new SavedGigDao();
//# sourceMappingURL=savedGigDao.js.map