"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigReviewController = exports.GigReviewController = void 0;
const userConstant = require("./gigReviewConstant");
class GigReviewController {
    async addReview(params) {
        try {
            return userConstant.MESSAGES.SUCCESS.RESPONSE({});
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
}
exports.GigReviewController = GigReviewController;
exports.gigReviewController = new GigReviewController();
//# sourceMappingURL=gigReviewController.js.map