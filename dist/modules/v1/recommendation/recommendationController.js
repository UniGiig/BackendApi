"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recommendationController = exports.RecommendationController = void 0;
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
            console.log("active gigs: ", activeGigs);
            // get user settings
            const user = await user_1.userDao.findUserById(params.userData);
            // apply sorting method 
            console.log("activeGigsData: ", activeGigs.data);
            this.recommendationSort(activeGigs.data, user.services);
            return config.MESSAGES.SUCCESS.RESPONSE({ "activeGigs": activeGigs.data });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.RecommendationController = RecommendationController;
exports.recommendationController = new RecommendationController();
//# sourceMappingURL=recommendationController.js.map