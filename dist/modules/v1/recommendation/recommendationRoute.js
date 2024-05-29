"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecommendationRoute = void 0;
const AuthToken_1 = require("../../../middleware/AuthToken");
const routes_1 = require("../../../routes/routes");
const gigValidator_1 = require("../gig/gigValidator");
const response_1 = require("../../../utils/response");
const recommendationController_1 = require("./recommendationController");
class RecommendationRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!RecommendationRoute.instance) {
            RecommendationRoute.instance = new RecommendationRoute();
        }
        return RecommendationRoute.instance.router;
    }
    init() {
        // Get all the gigs - used on student home page
        this.router.get("/", gigValidator_1.validateGetGig, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = await recommendationController_1.recommendationController.getRecommendedGigs(Object.assign(Object.assign({}, req.query), req.body));
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
    }
}
exports.RecommendationRoute = RecommendationRoute;
RecommendationRoute.path = '/recommendation';
//# sourceMappingURL=recommendationRoute.js.map