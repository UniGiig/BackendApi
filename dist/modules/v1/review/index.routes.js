"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewRoute = void 0;
const AuthToken_1 = require("../../../middleware/AuthToken");
const routes_1 = require("../../../routes/routes");
const reviewValidator = require("./reviewValidator");
const response_1 = require("../../../utils/response");
const reviewController_1 = require("./reviewController");
const userAccess_1 = require("../../../middleware/userAccess");
const models_1 = require("../models");
class ReviewRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        if (!ReviewRoute.instance) {
            ReviewRoute.instance = new ReviewRoute();
        }
        return ReviewRoute.instance.router;
    }
    init() {
        this.router.get("/", reviewValidator.validateGetReviews, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.client), async (req, res) => {
            try {
                const result = await reviewController_1.reviewController.getAllReviews(req.query);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/submit", reviewValidator.validateSubmitReview, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.client), async (req, res) => {
            try {
                const result = await reviewController_1.reviewController.submitReview(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // this.router.get("/recalc",
        //     async (req, res) => {
        //         try {                    
        //             const result = await reviewDao.recalculateRating(req.body.t);
        //             sendResp(res, result)
        //         } catch (error) {
        //             handleError(res, error)
        //         }
        //     }
        // )
    }
}
exports.ReviewRoute = ReviewRoute;
ReviewRoute.path = '/review';
//# sourceMappingURL=index.routes.js.map