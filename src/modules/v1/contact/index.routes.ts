import { auth } from "../../../middleware/AuthToken";
import { BaseRoute } from "../../../routes/routes";
import * as contactValidator from "./contactValidator";
import { handleError, sendResp } from "../../../utils/response";
import { contactController } from "./contactController";

export class ContactRoute extends BaseRoute {

    public static path = '/contact'
    public static instance: ContactRoute;

    private constructor() {
        super()
        this.init()
    }

    static get router() {
        if (!ContactRoute.instance) {
            ContactRoute.instance = new ContactRoute()
        }
        return ContactRoute.instance.router
    }

    private init() {

        this.router.post("/",
            contactValidator.validateContact,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = await contactController.addContact({ ...req.query, ...req.body });
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

    }
}