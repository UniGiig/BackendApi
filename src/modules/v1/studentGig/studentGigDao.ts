import { AuthParams } from "../../../interface";
import { StudentGigRequest } from "../../../interface/StudentGigRequest";
import { BaseDao } from "../base";
import { gigDao } from "../gig";
import { Status } from "../models";
import { userDao } from "../user";
import { MESSAGES } from "./studentGigConstant";

export class StudentGigDao extends BaseDao {
    async getApplicants(params, userData: AuthParams) {
        const gig = await gigDao.findOne('gigs', {_id: params.gigId}, {}, {}, {})
        if (gig.userId !== userData.id) {
            return Promise.reject(MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS)
        }
        return await this.find('studentGigs', {gigId: params.gigId}, {}, {}, {}, {}, {
            path: 'userId',
            select: { 'email': 1,'aboutYourSelf':1, 'services': 1, 'jobsCompleted': 1}
         })
    }

    async applyToGig(params: StudentGigRequest.ApplyGig) {
        try {
            const data = {
                gigId: params.gigId,
                userId: params.userData,
                status: Status.Pending
            }
            const currentApplication = await this.findOne('studentGigs', {
                gigId: params.gigId,
                userId: params.userData,
            }, {}, {}, {})
            if (currentApplication) {
                return Promise.reject(MESSAGES.ERROR.STUDENT_ALREADY_APPLIED)
            }
            await this.save('studentGigs', data)
            await userDao.findOneAndUpdate('users', { _id: params.userData.id }, {$inc: {'jobsApplied': 1}}, {})
            await gigDao.findOneAndUpdate('gigs', { _id: params.gigId }, {$inc : {'appliedUsers' : 1}}, {})
        } catch (error) {
            return Promise.reject(error)
        }
    }
}

export const studentGigDao = new StudentGigDao()