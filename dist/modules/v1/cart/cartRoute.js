"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartRoute = void 0;
const cartController_1 = require("./cartController");
const cartValidator = require("./cartValidator");
const routes_1 = require("../../../routes/routes");
const response_1 = require("../../../utils/response");
const AuthToken_1 = require("../../../middleware/AuthToken");
class CartRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!CartRoute.instance) {
            CartRoute.instance = new CartRoute();
        }
        return CartRoute.instance.router;
    }
    init() {
        this.router.post("/add", cartValidator.validateAddCart, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await cartController_1.cartController.addCart(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.delete("/delete", cartValidator.validateDeleteCart, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await cartController_1.cartController.deleteCart(req.query, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/list", cartValidator.validateListCart, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await cartController_1.cartController.list(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.CartRoute = CartRoute;
CartRoute.path = '/cart';
//# sourceMappingURL=cartRoute.js.map