"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryRoute = void 0;
const response_1 = require("../../../utils/response");
const AuthToken_1 = require("../../../middleware/AuthToken");
const routes_1 = require("../../../routes/routes");
class CategoryRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        if (!CategoryRoute.instance) {
            CategoryRoute.instance = new CategoryRoute();
        }
        return CategoryRoute.instance.router;
    }
    init() {
        this.router.get('/', AuthToken_1.auth.BasicAuth, (req, res) => {
            try {
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
    }
}
exports.CategoryRoute = CategoryRoute;
CategoryRoute.path = '/category';
//# sourceMappingURL=index.routes.js.map