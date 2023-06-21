"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contactUsController = exports.ContactUsController = void 0;
const contactUsDao_1 = require("./contactUsDao");
const contactUsConstant = require("./contactUsConstant");
class ContactUsController {
    async contactUs(params) {
        try {
            contactUsDao_1.contactUsDao.addContactUs(params);
            return contactUsConstant.MESSAGES.SUCCESS.CONTACT_US({});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.ContactUsController = ContactUsController;
exports.contactUsController = new ContactUsController();
//# sourceMappingURL=contactUsController.js.map