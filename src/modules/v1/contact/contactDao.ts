import { BaseDao } from "../base";

export class ContactDao extends BaseDao {

    private projectUser = { name: 1, email: 1, message: 1  };

    async addContact(params) {
        delete params._id;

        return await this.save("contacts", {
            ...params
        })
    }

}

export const contactDao = new ContactDao()