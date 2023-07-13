"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SavedGigRoute = void 0;
const routes_1 = require("../../../routes/routes");
class SavedGigRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        if (!SavedGigRoute.instance) {
            SavedGigRoute.instance = new SavedGigRoute();
        }
        return SavedGigRoute.instance.router;
    }
    init() {
    }
}
exports.SavedGigRoute = SavedGigRoute;
SavedGigRoute.path = '/savedGig';
//# sourceMappingURL=index.routes.js.map