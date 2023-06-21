"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminOrderController = exports.AdminOrderController = void 0;
const orderDao_1 = require("../orders/orderDao");
const config = require("../../../config");
class AdminOrderController {
    async list(params, tokenData) {
        try {
            const step1 = await orderDao_1.orderDao.onlineOrderListingEgreen(params);
            return config.MESSAGES.SUCCESS.DEFAULT(step1);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async orderDetails(params) {
        try {
            const step1 = await orderDao_1.orderDao.getOrderByRequestId({ orderId: params.Id });
            return config.MESSAGES.SUCCESS.DEFAULT(step1.length > 0 ? step1[0] : {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
}
exports.AdminOrderController = AdminOrderController;
exports.adminOrderController = new AdminOrderController();
//# sourceMappingURL=adminOrderController.js.map