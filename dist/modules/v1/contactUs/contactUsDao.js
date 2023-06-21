"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contactUsDao = exports.ContactUsDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
class ContactUsDao extends BaseDao_1.BaseDao {
    async addContactUs(params) {
        return await this.save("contact_us", params);
    }
}
exports.ContactUsDao = ContactUsDao;
exports.contactUsDao = new ContactUsDao();
//# sourceMappingURL=contactUsDao.js.map