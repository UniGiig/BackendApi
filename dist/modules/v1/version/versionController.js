"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.versionController = exports.VersionController = void 0;
const versionDao_1 = require("./versionDao");
const config = require("../../../config");
class VersionController {
    async getVersion(params) {
        try {
            const reviews = await versionDao_1.versionDao.getVersion(params);
            return config.MESSAGES.SUCCESS.RESPONSE(reviews);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.VersionController = VersionController;
exports.versionController = new VersionController();
//# sourceMappingURL=versionController.js.map