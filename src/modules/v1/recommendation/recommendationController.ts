import { gigDao }  from "../gig";
import { userDao } from "../user";
import * as config from "../../../config";


export class RecommendationController {

    constructor(){
        // instantiate the classes for each sorting method
    }

    // here's a dummy placeholder recommendation 
    recommendationSort(gigArray: any[], userServicesArray: any[]){
        return; 
    }

    async getRecommendedGigs(params: any) {
        try {
            console.log("params =>", params);            
            // get activeGigs
            const activeGigs = await gigDao.studentGigsList(params);

            console.log("active gigs: ", activeGigs);
            // get user settings
            const user = await userDao.findUserById(params.userData);

            // apply sorting method 
            console.log("activeGigsData: ", activeGigs.data);
            this.recommendationSort(activeGigs.data, user.services);
            return config.MESSAGES.SUCCESS.RESPONSE({ "activeGigs": activeGigs.data });
        } catch (error) {
            return Promise.reject(error);
        }
    }
    
}


export const recommendationController = new RecommendationController();