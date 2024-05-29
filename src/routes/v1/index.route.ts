import { BaseRoute } from '../routes';
import { sendResp, handleError } from '../../utils/response';

import { AdminUserRoute } from "../../modules/v1/adminUser/index.routes";
import { UserRoute } from "../../modules/v1/user/index.routes";
import { GigRoute } from '../../modules/v1/gig/index.routes';
import { StudentGigRoute } from '../../modules/v1/studentGig';
import { ReviewRoute } from '../../modules/v1/review';
import { CategoryRoute } from '../../modules/v1/category';
import { NotificationRoute } from '../../modules/v1/notification';
import { ContactRoute } from '../../modules/v1/contact';
import { VersionRoute } from '../../modules/v1/version';
import { RecommendationRoute } from '../../modules/v1/recommendation';


export class ApiRoutes extends BaseRoute {
    public static path = '/api/v1';
    private static instance: ApiRoutes;

    private constructor() {
        super();
        this.init();
    }

    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!ApiRoutes.instance) {
            ApiRoutes.instance = new ApiRoutes();
        }
        return ApiRoutes.instance.router;
    }

    private init() {

        // testing.
        // this.router.get("/",
        // async (req, res) => {
        //     try {
        //         let result = {message: 'this works'};
        //         return sendResp(res, result)
        //     } catch (error) {
        //         return handleError(res, error)
        //     }
        // })

        this.router.use(AdminUserRoute.path, AdminUserRoute.router);
        this.router.use(UserRoute.path, UserRoute.router);
        this.router.use(GigRoute.path, GigRoute.router)
        this.router.use(StudentGigRoute.path, StudentGigRoute.router)
        this.router.use(ReviewRoute.path, ReviewRoute.router)
        this.router.use(CategoryRoute.path, CategoryRoute.router);
        this.router.use(NotificationRoute.path, NotificationRoute.router);
        this.router.use(ContactRoute.path, ContactRoute.router);
        this.router.use(VersionRoute.path, VersionRoute.router);
        this.router.use(RecommendationRoute.path, RecommendationRoute.router);


        this.router.use(function (err: any, req: any, res: any, next: any) {
            try {
                return handleError(res, err);
            } catch (err) {
                return handleError(res, err);
            }
        });
    }
}