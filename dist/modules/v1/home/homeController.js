"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.homeController = exports.HomeController = void 0;
const homeDao_1 = require("./homeDao");
const homeConstant = require("./homeConstant");
const product_1 = require("../product");
const category_1 = require("../category");
const user_1 = require("../user");
class HomeController {
    async home(params) {
        try {
            if (params.userId) {
                params.userDetails = await user_1.userDao.findUserById(params);
            }
            else {
                params.userDetails = { priceGroup: '' };
            }
            const homeData = {};
            homeData.setting = await homeDao_1.homeDao.getHomeData(params);
            homeData.categories = await category_1.categoryDao.categories({ categoryType: "category" });
            homeData.bestSellerProducts = await product_1.productDao.bestSellerProducts(params);
            return homeConstant.MESSAGES.SUCCESS.RESPONSE(homeData);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.HomeController = HomeController;
exports.homeController = new HomeController();
//# sourceMappingURL=homeController.js.map