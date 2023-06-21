"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactUsRoute = void 0;
const routes_1 = require("../../../routes/routes");
const contactUsValidator = require("./contactUsValidator");
const response_1 = require("../../../utils/response");
const contactUsController_1 = require("./contactUsController");
class ContactUsRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!ContactUsRoute.instance) {
            ContactUsRoute.instance = new ContactUsRoute();
        }
        return ContactUsRoute.instance.router;
    }
    init() {
        this.router.post("/", contactUsValidator.validateContactUs, 
        // auth.UserAuth,
        async (req, res) => {
            try {
                let result = await contactUsController_1.contactUsController.contactUs(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.ContactUsRoute = ContactUsRoute;
ContactUsRoute.path = '/contact-us';
//# sourceMappingURL=index.routes.js.map