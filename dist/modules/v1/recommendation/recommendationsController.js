"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecommendationController = void 0;
const gig_1 = require("../gig");
const user_1 = require("../user");
const config = require("../../../config");
class RecommendationController {
    constructor() {
        // instantiate the classes for each sorting method
    }
    // here's a dummy placeholder recommendation 
    recommendationSort(gigArray, userServicesArray) {
        return;
    }
    async getRecommendedGigs(params) {
        try {
            console.log("params =>", params);
            // get activeGigs
            const activeGigs = await gig_1.gigDao.studentGigsList(params);
            // get user settings
            const user = await user_1.userDao.findUserById(params.userData);
            let res = [];
            for (let gig in activeGigs) {
                res.push(gig);
            }
            // apply sorting method 
            this.recommendationSort(res, user.services);
            return config.MESSAGES.SUCCESS.RESPONSE({ res });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.RecommendationController = RecommendationController;
exports.RecommendationController = RecommendationController;
exports.recommendationController = new RecommendationController();
//# sourceMappingURL=recommendationsController.js.map