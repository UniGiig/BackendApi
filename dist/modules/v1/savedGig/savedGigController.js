"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.savedGigController = exports.SavedGigController = void 0;
const savedGigDao_1 = require("./savedGigDao");
const savedGigConstant_1 = require("./savedGigConstant");
class SavedGigController {
    async saveGig(params) {
        try {
            await savedGigDao_1.savedGigDao.saveGig(params);
            return savedGigConstant_1.MESSAGES.SUCCESS.GIG_SAVED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.SavedGigController = SavedGigController;
exports.savedGigController = new SavedGigController();
//# sourceMappingURL=savedGigController.js.map