"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = exports.BootStrap = void 0;
const BaseDao_1 = require("../base/BaseDao");
// import { settingDao } from "@modules/v1/setting/settingDao";
const config = require("../../../config");
// import { versionDao } from "../version";
const adminUserDao_1 = require("../adminUser/adminUserDao");
class BootStrap extends BaseDao_1.BaseDao {
    async bootstrapRecord() {
        let adminData = {
            "email": config.SERVER.ADMIN_CREDENTIALS.EMAIL,
            "password": config.SERVER.ADMIN_CREDENTIALS.PASSWORD,
            "name": config.SERVER.ADMIN_CREDENTIALS.NAME,
            "adminType": config.CONSTANT.ADMIN_TYPE.ADMIN
        };
        try {
            let step1 = await adminUserDao_1.adminUserDao.isEmailExists(adminData);
            console.log("Is Admin Exist", step1);
            if (!step1) {
                adminUserDao_1.adminUserDao.createAdmin(adminData);
            }
            // cronUtils.init();
        }
        catch (error) {
            return Promise.resolve();
        }
    }
}
exports.BootStrap = BootStrap;
exports.bootstrap = new BootStrap();
//# sourceMappingURL=Bootstrap.js.map