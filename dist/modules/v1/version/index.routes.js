"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VersionRoute = void 0;
const routes_1 = require("../../../routes/routes");
const reviewValidator = require("./versionValidator");
const response_1 = require("../../../utils/response");
const versionController_1 = require("./versionController");
class VersionRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        if (!VersionRoute.instance) {
            VersionRoute.instance = new VersionRoute();
        }
        return VersionRoute.instance.router;
    }
    init() {
        this.router.get("/", reviewValidator.validateGetVersion, async (req, res) => {
            try {
                const result = await versionController_1.versionController.getVersion(Object.assign(Object.assign({}, req.query), req.body));
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
    }
}
exports.VersionRoute = VersionRoute;
VersionRoute.path = '/version';
//# sourceMappingURL=index.routes.js.map