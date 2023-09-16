import { studentGigDao } from "./studentGigDao";
import { MESSAGES } from "./studentGigConstant";
import { AuthParams, StudentGigRequest } from "../../../interface";
import { gigDao } from "../gig";
export class SavedGigController {
    async getApplicants(params, userData: AuthParams) {
        try {

            const gigDetails = await gigDao.getGigById({ Id: params.gigId });
            
            if (gigDetails?.userId != userData._id) {
                return Promise.reject(MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS)
            }

            return await studentGigDao.getApplicants(params, userData)
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getApplicant(params, userData: AuthParams) {
        try {
            // return await studentGigDao.getApplicant(params, userData)
            // Get the gig to confirm properties
            const gig = await studentGigDao.findOne('gigs', {_id: params.gigId}, {
                _id: 1,
                userId: 1
            }, {}, {})
            if (!gig || gig.userId != userData._id) {
                return Promise.reject(MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS)
            }

            // Get the applicant
            const result = await studentGigDao.findOne('studentGigs', {
                gigId: gig._id,
                userId: params.studentId
            }, {}, {}, [
                {
                    path: 'userId',
                    select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode'
                }
            ])
            // Add the gig to the result
            result.gigId = gig;
    
            // Return the result
            return result
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async applyToGig(params: StudentGigRequest.ApplyGig) {
        try {
            await studentGigDao.applyToGig(params)

            return MESSAGES.SUCCESS.STUDENT_APPLIED
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getMyGigs(params) {
        try {
            return await studentGigDao.getAllApplicants(params)
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getMyStudentGigs(params) {
        try {
            return await studentGigDao.getMyStudentGigs(params)
        } catch (error) {
            return Promise.reject(error)
        }
    }
}

export const studentGigController = new SavedGigController();