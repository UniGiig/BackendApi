"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SavedGigRoute = void 0;
const AuthToken_1 = require("../../../middleware/AuthToken");
const routes_1 = require("../../../routes/routes");
const savedGigValidator = require("./savedGigValidator");
const response_1 = require("../../../utils/response");
const savedGigController_1 = require("./savedGigController");
const userAccess_1 = require("../../../middleware/userAccess");
const config_1 = require("../../../config");
class SavedGigRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        if (!SavedGigRoute.instance) {
            SavedGigRoute.instance = new SavedGigRoute();
        }
        return SavedGigRoute.instance.router;
    }
    init() {
        this.router.post("/save", savedGigValidator.validateSaveGig, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.allowList(config_1.CONSTANT.STATUS.ACTIVE), async (req, res) => {
            try {
                const result = savedGigController_1.savedGigController.saveGig(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
    }
}
exports.SavedGigRoute = SavedGigRoute;
SavedGigRoute.path = '/savedGig';
//# sourceMappingURL=index.routes.js.map