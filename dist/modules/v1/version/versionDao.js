"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.versionDao = exports.VersionDao = void 0;
const base_1 = require("../base");
class VersionDao extends base_1.BaseDao {
    constructor() {
        super(...arguments);
        this.projectUser = { firstName: 1, lastName: 1, email: 1, isVirtual: 1, isInPerson: 1, address: 1, mobileNo: 1, profilePicture: 1, aboutYourSelf: 1, pushNotificationKey: 1, isPushNotification: 1 };
    }
    async getVersion(params) {
        return await this.findOne('versions', { deviceType: params.deviceType }, {}, {}, {});
    }
}
exports.VersionDao = VersionDao;
exports.versionDao = new VersionDao();
//# sourceMappingURL=versionDao.js.map