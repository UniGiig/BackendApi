"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomeRoute = void 0;
const routes_1 = require("../../../routes/routes");
const response_1 = require("../../../utils/response");
const homeController_1 = require("./homeController");
class HomeRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!HomeRoute.instance) {
            HomeRoute.instance = new HomeRoute();
        }
        return HomeRoute.instance.router;
    }
    init() {
        this.router.get("/", 
        // userValidator.validateRecharge,
        // auth.UserAuth,
        async (req, res) => {
            try {
                let result = await homeController_1.homeController.home(req.query);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.HomeRoute = HomeRoute;
HomeRoute.path = '/home';
//# sourceMappingURL=index.routes.js.map