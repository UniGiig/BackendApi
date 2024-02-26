"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contactController = exports.ContactController = void 0;
const contactDao_1 = require("./contactDao");
const config = require("../../../config");
class ContactController {
    async addContact(params) {
        try {
            const contact = await contactDao_1.contactDao.addContact(params);
            return config.MESSAGES.SUCCESS.CONTACT_US({});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.ContactController = ContactController;
exports.contactController = new ContactController();
//# sourceMappingURL=contactController.js.map