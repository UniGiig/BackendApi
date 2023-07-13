import { CategoryRequest } from "../../../interface/CategoryRequest";
import { categoryDao } from "./categoryDao";
import { MESSAGES } from "./categoryConstant";
import { CONSTANT, SERVER } from "../../../config";

export class CategoryController {
    async getAllCategories(params) {
        try {
            return await categoryDao.findLean('categories', {}, {}, {})
        } catch (error) {
            return Promise.reject(error)
        }
    }
}

export const categoryController = new CategoryController();