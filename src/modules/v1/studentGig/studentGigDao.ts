import { AuthParams, UserData } from "../../../interface";
import { StudentGigRequest } from "../../../interface/StudentGigRequest";
import { BaseDao } from "../base";
import { GigStatus, IReview, IStudentGig, IUser } from "../models";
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

    async getApplicant(params, userData: AuthParams) {
        const gig = await this.findOne('gigs', {_id: params.gigId}, {
            _id: 1,
            userId: 1,
            title: 1,
            description: 1,
        }, {}, {})
        if (!gig || gig.userId != userData._id) {
            return Promise.reject(MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS)
        }
        const result = await this.findOne('studentGigs', {
            gigId: gig._id,
            userId: params.studentId
        }, {}, {}, [
            {
                path: 'userId',
                select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode'
            }
        ])

        console.log('a');
        console.log(gig);
        console.log('b');
        console.log(result);

        result.gigId = gig;

        console.log('c');
        console.log(result);


        return result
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
            await this.findOneAndUpdate('users', { _id: params.userData._id }, {$inc: {'jobsApplied': 1}}, {})
            await this.findOneAndUpdate('gigs', { _id: params.gigId }, {$inc : {'appliedUsers' : 1}}, {})
        } catch (error) {
            return Promise.reject(error)
        }
    }

    // Gets all of the clients applicants for the gigs that they specify
    async getAllApplicants (params: StudentGigRequest.GetAllApplicants) {
        const applicants = await this.find('studentGigs', {
            gigId: {
                $in: params.gigs
            }
        }, {}, {}, {}, {}, [{
            path: 'userId',
            select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode'
        }, {
            path: 'gigId',
            select: 'userId'
        }])

        for (let applicant of applicants) {
            if (applicant.gigId.userId != params.userData._id) {
                return Promise.reject(MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS)
            }
        }

        return applicants
    }

    async getMyGigs(params: UserData) {
        /*// Get all gigs that this user has created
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
        return applicants*/
        const gigs = await this.find('studentGigs', {
            status: {
                $ne: GigStatus.Pending
            }
        }, {}, {}, {}, {}, [
            {
                path: 'userId',
                select: 'firstName lastName profilePicture'
            }, 
            {
                path: 'gigId'
            }
        ])

        const pendingGigs = await this.find('gigs', {
            userId: params.userData._id,
            status: GigStatus.Pending
        }, {}, {}, {}, {}, {})

        return [...gigs, ...pendingGigs.map(item => ({
            ...item,
            gigId: item
        }))]
    }

    async getMyStudentGigs(params: UserData) {
        const gigs: IStudentGig[] = await this.find('studentGigs', {
            userId: params.userData._id,
        }, {}, {}, {}, {}, {
            path: 'gigId',
            populate: {
                path: 'userId',
                select: 'firstName lastName profilePicture'
            }
        })
        return gigs
    }
}

export const studentGigDao = new StudentGigDao()