"use strict";
import { auth } from "../../../middleware/AuthToken";
import { BaseRoute } from '../../../routes/routes';
import { validateGetGig } from '../gig/gigValidator';
import { sendResp, handleError } from '../../../utils/response';
import { recommendationController } from './recommendationController'; 

export class RecommendationRoute extends BaseRoute {
    
    public static path = '/recommendation';
    private static instance: RecommendationRoute; 

    private constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!RecommendationRoute.instance) {
            RecommendationRoute.instance = new RecommendationRoute();
        }
        return RecommendationRoute.instance.router;
    }
    private init() {
        // Get all the gigs - used on student home page
        this.router.get("/", validateGetGig, auth.UserAuth, async (req, res) => {
            try {
                const docs = await recommendationController.getRecommendedGigs(Object.assign(Object.assign({}, req.query), req.body));
                sendResp(res, docs);
            }
            catch (error) {
                handleError(res, error);
            }
        });
        
    }
}


// ** quick notes ** 
// to test: 
// - sign in as a student 
// - go to the path!