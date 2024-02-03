"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactRoute = void 0;
const AuthToken_1 = require("../../../middleware/AuthToken");
const routes_1 = require("../../../routes/routes");
const contactValidator = require("./contactValidator");
const response_1 = require("../../../utils/response");
const contactController_1 = require("./contactController");
class ContactRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        if (!ContactRoute.instance) {
            ContactRoute.instance = new ContactRoute();
        }
        return ContactRoute.instance.router;
    }
    init() {
        this.router.post("/", contactValidator.validateContact, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = await contactController_1.contactController.addContact(Object.assign(Object.assign({}, req.query), req.body));
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
    }
}
exports.ContactRoute = ContactRoute;
ContactRoute.path = '/contact';
//# sourceMappingURL=index.routes.js.map