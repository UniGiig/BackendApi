import { handleError, sendResp } from "../../../utils/response";
import { auth } from "../../../middleware/AuthToken";
import { BaseRoute } from "../../../routes/routes";
import { categoryController } from "./categoryController";

export class CategoryRoute extends BaseRoute {
    public static path = '/category';
    public static instance: CategoryRoute;
    
    private constructor() {
        super()
        this.init()
    }

    public static get router() {
        if (!CategoryRoute.instance) {
            CategoryRoute.instance = new CategoryRoute()
        }
        return CategoryRoute.instance.router
    }
    

    private init() {
        this.router.get('/',
            auth.BasicAuth,
            async (req, res) => {
                try {
                    const data = await categoryController.getAllCategories(req.body)
                    sendResp(res, data)
                } catch (error) {
                    handleError(res, error)
                }
            })
    }
}