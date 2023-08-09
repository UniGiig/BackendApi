"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GigReviewRoute = void 0;
const routes_1 = require("../../../routes/routes");
const gigReviewValidator = require("./gigReviewValidator");
const response_1 = require("../../../utils/response");
const gigReviewController_1 = require("./gigReviewController");
const AuthToken_1 = require("../../../middleware/AuthToken");
class GigReviewRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!GigReviewRoute.instance) {
            GigReviewRoute.instance = new GigReviewRoute();
        }
        return GigReviewRoute.instance.router;
    }
    init() {
        this.router.post("/", gigReviewValidator.addGigReview, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                let result = await gigReviewController_1.gigReviewController.addReview(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
    }
}
exports.GigReviewRoute = GigReviewRoute;
GigReviewRoute.path = '/gig-review';
//# sourceMappingURL=index.routes.js.map