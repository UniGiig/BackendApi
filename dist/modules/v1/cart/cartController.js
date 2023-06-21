"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cartController = exports.CartController = void 0;
const cartDao_1 = require("./cartDao");
const config = require("../../../config");
class CartController {
    async addCart(params) {
        try {
            params.userId = params.userData.userId;
            const productDetails = await cartDao_1.cartDao.getProductInCart(params);
            if (productDetails) {
                await cartDao_1.cartDao.updateCart(params);
            }
            else {
                await cartDao_1.cartDao.addToCart(params);
            }
            return config.MESSAGES.SUCCESS.DEFAULT({});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async deleteCart(params, userData) {
        try {
            params.userId = userData.userId;
            await cartDao_1.cartDao.deleteCartProduct(params);
            return config.MESSAGES.SUCCESS.CART_PRODUCT_DELETED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async list(params) {
        try {
            const carts = await cartDao_1.cartDao.userCartProducts(params);
            return config.MESSAGES.SUCCESS.DEFAULT(carts);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
}
exports.CartController = CartController;
exports.cartController = new CartController();
//# sourceMappingURL=cartController.js.map