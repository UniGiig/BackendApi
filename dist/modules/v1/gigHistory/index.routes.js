"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GigHistoryRoute = void 0;
const AuthToken_1 = require("../../../middleware/AuthToken");
const routes_1 = require("../../../routes/routes");
const response_1 = require("../../../utils/response");
class GigHistoryRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        if (!GigHistoryRoute.instance) {
            GigHistoryRoute.instance = new GigHistoryRoute();
        }
        return GigHistoryRoute.instance.router;
    }
    init() {
        this.router.get("/", AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = {}; //await gigHistoryController.addGigHistory(req.query)
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
    }
}
exports.GigHistoryRoute = GigHistoryRoute;
GigHistoryRoute.path = '/gig-history';
//# sourceMappingURL=index.routes.js.map