"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GigRoute = void 0;
const routes_1 = require("../../../routes/routes");
const gigValidator_1 = require("./gigValidator");
const response_1 = require("../../../utils/response");
const gigController_1 = require("./gigController");
class GigRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        if (!GigRoute.instance) {
            GigRoute.instance = new GigRoute;
        }
        return GigRoute.instance.router;
    }
    init() {
        this.router.get("/", 
        // validateGetGigs,
        async (req, res) => {
            try {
                const docs = await gigController_1.gigController.getGigs(res.body);
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/", gigValidator_1.validatePostGig, async (req, res) => {
            try {
                const newDoc = await gigController_1.gigController.postGig(req.body);
                (0, response_1.sendResp)(res, newDoc);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
    }
}
exports.GigRoute = GigRoute;
GigRoute.path = '/gig';
//# sourceMappingURL=index.routes.js.map