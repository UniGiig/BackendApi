import { contactDao } from "./contactDao";
import * as config from "../../../config";

export class ContactController {

    async addContact(params) {
        try {
            const contact = await contactDao.addContact(params);
            return config.MESSAGES.SUCCESS.CONTACT_US({});
        } catch (error) {
            return Promise.reject(error)
        }
    }

}

export const contactController = new ContactController();