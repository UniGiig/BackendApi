"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigDao = exports.GigDao = void 0;
const base_1 = require("../base");
class GigDao extends base_1.BaseDao {
    async addGig(params) {
        await this.save("gigs", Object.assign(Object.assign({}, params), { userData: undefined, userId: params.userData._id }));
    }
    async studentHome() {
        let gigs = await this.findLean('gigs', {}, {}, {});
        gigs.map(data => {
            if (data.isShowMobileNo) {
                data.mobileNo = '';
            }
            if (!data.isPriceNegotiable) {
                delete data.price;
            }
            if (!data.isShowLocation) {
                delete data.address;
            }
            return data;
        });
        return gigs;
    }
}
exports.GigDao = GigDao;
exports.gigDao = new GigDao();
//# sourceMappingURL=gigDao.js.map