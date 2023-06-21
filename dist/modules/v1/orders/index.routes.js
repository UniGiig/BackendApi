"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderRoute = void 0;
const routes_1 = require("../../../routes/routes");
const orderValidator = require("./orderValidator");
const response_1 = require("../../../utils/response");
const orderController_1 = require("./orderController");
const AuthToken_1 = require("../../../middleware/AuthToken");
class OrderRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!OrderRoute.instance) {
            OrderRoute.instance = new OrderRoute();
        }
        return OrderRoute.instance.router;
    }
    init() {
        this.router.post("/create", orderValidator.validateOrder, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await orderController_1.orderController.createOrder(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/list", AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await orderController_1.orderController.getUserOrders(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/summery", orderValidator.validateOrderSummery, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await orderController_1.orderController.orderSummary(Object.assign(Object.assign({}, req.query), { userData: req.body.userData }));
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.OrderRoute = OrderRoute;
OrderRoute.path = '/order';
//# sourceMappingURL=index.routes.js.map