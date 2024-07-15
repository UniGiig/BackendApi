import { CONSTANT } from "../../../config";
import { AuthParams, UserData } from "../../../interface";
import { StudentGigRequest } from "../../../interface/StudentGigRequest";
import { BaseDao } from "../base";
import { MESSAGES } from "./studentGigConstant";
import { IStudentGig } from "./studentGigModel";
import * as config from "../../../config";
import { ModuleResolutionKind } from "typescript";

export class StudentGigDao extends BaseDao {
    async getApplicants(params, userData: AuthParams) {
        
        return await this.find('studentGigs', {gigId: params.gigId}, {}, {}, {}, {}, {
            path: 'userId',
            select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode pushNotificationKey isPushNotification'
         })
    }

    private async getApplicant(params, userData: AuthParams) {
        const gig = await this.findOne('gigs', {_id: params.gigId}, {
            _id: 1,
            userId: 1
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
                select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode pushNotificationKey isPushNotification'
            }
        ])
        result.gigId = gig;

        return result
    }

    async findStudentGig(params) {
        try {
            const query: any = {};
            query.gigId = params.gigId;
            query.userId = params.userData._id;

            query.status = { $ne: config.CONSTANT.GIG_STATUS.CANCELLED };

            return await this.findOneLean('studentGigs', query, {}, {}, )

        } catch (err) {
            throw err;
        }
    }

    async showInterestInGig(params: StudentGigRequest.showInterestInGig ) {
        try {
            const data = {
                gigId: params.gigId,
                userId: params.userData._id,
            }

            const result = await this.findOneLean('studentGigs', data, {}, {}, )

            if(!result){
                console.log("gig save data =>", data);
                return await this.save('studentGigs', data)
            }
            else return MESSAGES.ERROR.STUDENT_ALREADY_INTERESTED
            
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async applyToGig(params: StudentGigRequest.ApplyGig) {
        try {

            let updates = {
                whyHireMe: params?.whyHireMe,
                status: config.CONSTANT.GIG_STATUS.APPLIED
            }

            const result = await this.findOneAndUpdate(
                'studentGigs',
                { gigId: params.gigId, userData:{ _id: params.userId }},
                updates,
                {}
            )

            // If StudentGig doesn't exist, then create new entry
            if(!result){

                let data = {
                    gigId: params.gigId,
                    userId: params.userData,
                    whyHireMe: params?.whyHireMe,
                    status: config.CONSTANT.GIG_STATUS.APPLIED
                }
                
                console.log("gig save data =>", data);
                await this.save('studentGigs', data)
            }
            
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

        // Get gigid
        // Get gigId.userId
        // Check if gigId.userId == userData._id

        const aggPipe = [
            {
                $match: {
                    gigId: {
                        $in: params.gigs
                    }
                }
            },
            {
                $lookup: {
                    from: CONSTANT.DB_MODEL_REF.GIGS,
                    localField: 'gigId',
                    foreignField: '_id',
                    as: 'gig'
                }
            },
        ]

        for (let applicant of applicants) {
            if (applicant.gigId.userId != params.userData._id) {
                return Promise.reject(MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS)
            }
        }

        return applicants
    }

    async getMyGigs(params: { pageNo?: any; userData: AuthParams }) {
        const gigs = await this.find('studentGigs', {
            status: {
                $ne: CONSTANT.GIG_STATUS.APPLIED
            }
        }, {}, {}, {}, {
            pageNo: params.pageNo || 0,
            limit: 40
        }, [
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
            status: CONSTANT.GIG_STATUS.ACTIVE
        }, {}, {}, {}, {}, {})

        return [...gigs, ...pendingGigs.map(item => ({
            ...item,
            gigId: item
        }))]
    }

    async getMyStudentGigs(params: { pageNo?: any; userData: AuthParams }) {
        const gigs: any = await this.find('studentGigs', {
            userId: params.userData._id,
        }, {}, {}, {}, {
            pageNo: params.pageNo || 0,
            limit: 100
        }, {
            path: 'gigId',
            populate: {
                path: 'userId',
                select: 'firstName lastName profilePicture'
            }
        })
        return gigs
    }

    async updateMyStudentGigs(params, update: Partial<IStudentGig>){
        const { userId, gigId } = params
        return await this.findOneAndUpdate('studentGigs', { userId: userId, gigId: gigId }, update, {})
    }
}

export const studentGigDao = new StudentGigDao()