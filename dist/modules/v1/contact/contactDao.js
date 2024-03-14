"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contactDao = exports.ContactDao = void 0;
const base_1 = require("../base");
class ContactDao extends base_1.BaseDao {
    constructor() {
        super(...arguments);
        this.projectUser = { name: 1, email: 1, message: 1 };
    }
    async addContact(params) {
        delete params._id;
        return await this.save("contacts", Object.assign({}, params));
    }
}
exports.ContactDao = ContactDao;
exports.contactDao = new ContactDao();
//# sourceMappingURL=contactDao.js.map