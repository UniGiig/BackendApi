"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminOrderRoute = void 0;
const routes_1 = require("../../../routes/routes");
const userValidator = require("./AdminOrderValidator");
const response_1 = require("../../../utils/response");
const adminOrderController_1 = require("./adminOrderController");
const orderController_1 = require("../orders/orderController");
const AuthToken_1 = require("../../../middleware/AuthToken");
class AdminOrderRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!AdminOrderRoute.instance) {
            AdminOrderRoute.instance = new AdminOrderRoute();
        }
        return AdminOrderRoute.instance.router;
    }
    init() {
        this.router.get("/list", userValidator.validateListing, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await adminOrderController_1.adminOrderController.list(req.query, req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/detail/:Id", AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await adminOrderController_1.adminOrderController.orderDetails(req.params);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/download", AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await orderController_1.orderController.downloadSapOrders(req.body.adminData);
                res.setHeader("mode", "attachment");
                res.setHeader("type", "application/vnd.ms-excel");
                res.setHeader("ContentType", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
                res.setHeader("filename", "ordersList.xlsx");
                res.setHeader("confine", false);
                return res.download(result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/report/download", AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await orderController_1.orderController.downloadOrdersReport(req.body.adminData);
                res.setHeader("mode", "attachment");
                res.setHeader("type", "application/vnd.ms-excel");
                res.setHeader("ContentType", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
                res.setHeader("filename", "orders_report.xlsx");
                res.setHeader("confine", false);
                return res.download(result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.AdminOrderRoute = AdminOrderRoute;
AdminOrderRoute.path = '/admin/order';
//# sourceMappingURL=index.routes.js.map