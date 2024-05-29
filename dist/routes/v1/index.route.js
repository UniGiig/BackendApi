"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiRoutes = void 0;
const routes_1 = require("../routes");
const response_1 = require("../../utils/response");
const index_routes_1 = require("../../modules/v1/adminUser/index.routes");
const index_routes_2 = require("../../modules/v1/user/index.routes");
const index_routes_3 = require("../../modules/v1/gig/index.routes");
const studentGig_1 = require("../../modules/v1/studentGig");
const review_1 = require("../../modules/v1/review");
const category_1 = require("../../modules/v1/category");
const notification_1 = require("../../modules/v1/notification");
const contact_1 = require("../../modules/v1/contact");
const version_1 = require("../../modules/v1/version");
const recommendation_1 = require("../../modules/v1/recommendation");
class ApiRoutes extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!ApiRoutes.instance) {
            ApiRoutes.instance = new ApiRoutes();
        }
        return ApiRoutes.instance.router;
    }
    init() {
        // testing.
        // this.router.get("/",
        // async (req, res) => {
        //     try {
        //         let result = {message: 'this works'};
        //         return sendResp(res, result)
        //     } catch (error) {
        //         return handleError(res, error)
        //     }
        // })
        this.router.use(index_routes_1.AdminUserRoute.path, index_routes_1.AdminUserRoute.router);
        this.router.use(index_routes_2.UserRoute.path, index_routes_2.UserRoute.router);
        this.router.use(index_routes_3.GigRoute.path, index_routes_3.GigRoute.router);
        this.router.use(studentGig_1.StudentGigRoute.path, studentGig_1.StudentGigRoute.router);
        this.router.use(review_1.ReviewRoute.path, review_1.ReviewRoute.router);
        this.router.use(category_1.CategoryRoute.path, category_1.CategoryRoute.router);
        this.router.use(notification_1.NotificationRoute.path, notification_1.NotificationRoute.router);
        this.router.use(contact_1.ContactRoute.path, contact_1.ContactRoute.router);
        this.router.use(version_1.VersionRoute.path, version_1.VersionRoute.router);
        this.router.use(recommendation_1.RecommendationRoute.path, recommendation_1.RecommendationRoute.router);
        this.router.use(function (err, req, res, next) {
            try {
                return (0, response_1.handleError)(res, err);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.ApiRoutes = ApiRoutes;
ApiRoutes.path = '/api/v1';
//# sourceMappingURL=index.route.js.map