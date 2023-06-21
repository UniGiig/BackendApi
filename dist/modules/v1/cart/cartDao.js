"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cartDao = exports.CartDao = void 0;
const base_1 = require("../base");
const mongoose = require("mongoose");
class CartDao extends base_1.BaseDao {
    /**
     * @function Add product to cart
     * @description add product to cart with quantity
     */
    async addToCart(params) {
        return await this.insert("carts", params, {});
    }
    async getProductInCart(params) {
        const query = {};
        query.userId = new mongoose.Types.ObjectId(params.userId);
        query.productId = new mongoose.Types.ObjectId(params.productId);
        return await this.findOneLean("carts", query, {}, {});
    }
    async updateCart(params) {
        const query = {};
        query.userId = new mongoose.Types.ObjectId(params.userId);
        query.productId = new mongoose.Types.ObjectId(params.productId);
        return await this.findOneAndUpdate("carts", query, { quantity: params.quantity }, {});
    }
    /**
     * @function clear product from cart
     * @description clear all product corespond to user from cart
     */
    async clearCart(params) {
        const query = {};
        query.userId = new mongoose.Types.ObjectId(params.userId);
        return await this.deleteMany("carts", query);
    }
    /**
     * @function clear product from cart
     * @description clear all product corespond to user from cart
     */
    async deleteCartProduct(params) {
        const query = {};
        query.userId = new mongoose.Types.ObjectId(params.userId);
        query.productId = new mongoose.Types.ObjectId(params.productId);
        return await this.deleteMany("carts", query);
    }
    /**
     * @function clear get user cart product
     * @description clear all product corespond to user from cart
     */
    async userCartProducts(params) {
        const query = {};
        query.userId = new mongoose.Types.ObjectId(params.userData.userId);
        return await this.findLean("carts", query, {}, {});
    }
}
exports.CartDao = CartDao;
exports.cartDao = new CartDao();
//# sourceMappingURL=cartDao.js.map