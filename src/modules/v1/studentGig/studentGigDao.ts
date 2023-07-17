import { AuthParams } from "../../../interface";
import { StudentGigRequest } from "../../../interface/StudentGigRequest";
import { BaseDao } from "../base";
import { GigStatus } from "../models";
import { MESSAGES } from "./studentGigConstant";

export class StudentGigDao extends BaseDao {
    async getApplicants(params, userData: AuthParams) {
        const gig = await this.findOne('gigs', {_id: params.gigId}, {}, {}, {})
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
}

export const studentGigDao = new StudentGigDao()