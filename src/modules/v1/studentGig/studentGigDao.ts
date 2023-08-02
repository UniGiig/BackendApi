import { AuthParams } from "../../../interface";
import { StudentGigRequest } from "../../../interface/StudentGigRequest";
import { BaseDao } from "../base";
import { GigStatus, IGig, IStudentGig, IUser } from "../models";
import { MESSAGES } from "./studentGigConstant";

export class StudentGigDao extends BaseDao {
    async getApplicants(params, userData: AuthParams) {
        const gig = await this.findOne('gigs', {_id: params.gigId}, {}, {}, {})
        // console.log(gig.userId)
        // console.log(userData.id)
        // The test results show the only way to prove inequality.
        // console.log(gig.userId == userData.id) false
        // console.log(gig.userId === userData.id) false
        // console.log(gig.userId == userData._id) true
        // console.log(gig.userId === userData._id) false
        if (gig.userId != userData._id) {
            return Promise.reject(MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS)
        }
        return await this.find('studentGigs', {gigId: params.gigId}, {}, {}, {}, {}, {
            path: 'userId',
            select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode'
         })
    }

    async applyToGig(params: StudentGigRequest.ApplyGig) {
        try {
            const data = {
                gigId: params.gigId,
                userId: params.userData,
                status: GigStatus.Pending
            }
            const currentApplication = await this.findOne('studentGigs', {
                gigId: params.gigId,
                userId: params.userData,
            }, {}, {}, {})
            if (currentApplication) {
                return Promise.reject(MESSAGES.ERROR.STUDENT_ALREADY_APPLIED)
            }
            await this.save('studentGigs', data)
            await this.findOneAndUpdate('users', { _id: params.userData.id }, {$inc: {'jobsApplied': 1}}, {})
            await this.findOneAndUpdate('gigs', { _id: params.gigId }, {$inc : {'appliedUsers' : 1}}, {})
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getMyGigs(params) {
        // Get all gigs that this user has created
        const gigs: IGig[] = await this.find('gigs', {userId: params.userData._id}, {}, {}, {}, {}, {})
        let applicants = []

        // Go through each one and get all of the applicants for them.
        // Workaround: foreach loops are annoying when used with promises, so manual repeating
        for (let item of gigs) {
            // Save mongodb requests when unnessacary
            if (item.appliedUsers === 0) {
                continue
            }
            // Add the user - will delete most information
            const studentGigItems: IStudentGig[] = await this.find('studentGigs', {gigId: item.id}, {}, {}, {}, {}, {
                path: 'userId',
                select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode'
            })
            for (let applicant of studentGigItems) {
                applicant.gigId = item

                applicants.push(applicant)
                console.log(applicant)
            }
        }
        console.log(applicants)
        return applicants
    }
}

export const studentGigDao = new StudentGigDao()