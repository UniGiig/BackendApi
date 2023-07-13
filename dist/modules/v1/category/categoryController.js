"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryController = exports.CategoryController = void 0;
const categoryDao_1 = require("./categoryDao");
class CategoryController {
    async getAllCategories(params) {
        try {
            return await categoryDao_1.categoryDao.findLean('categories', {}, {}, {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.CategoryController = CategoryController;
exports.categoryController = new CategoryController();
//# sourceMappingURL=categoryController.js.map