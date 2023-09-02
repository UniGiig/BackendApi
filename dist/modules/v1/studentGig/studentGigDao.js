"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentGigDao = exports.StudentGigDao = void 0;
const config_1 = require("../../../config");
const base_1 = require("../base");
const models_1 = require("../models");
const studentGigConstant_1 = require("./studentGigConstant");
class StudentGigDao extends base_1.BaseDao {
    async getApplicants(params, userData) {
        const gig = await this.findOne('gigs', { _id: params.gigId }, {}, {}, {});
        // console.log(gig.userId)
        // console.log(userData.id)
        // The test results show the only way to prove inequality.
        // console.log(gig.userId == userData.id) false
        // console.log(gig.userId === userData.id) false
        // console.log(gig.userId == userData._id) true
        // console.log(gig.userId === userData._id) false
        if (gig.userId != userData._id) {
            return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS);
        }
        return await this.find('studentGigs', { gigId: params.gigId }, {}, {}, {}, {}, {
            path: 'userId',
            select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode'
        });
    }
    async getApplicant(params, userData) {
        const gig = await this.findOne('gigs', { _id: params.gigId }, {
            _id: 1,
            userId: 1
        }, {}, {});
        if (!gig || gig.userId != userData._id) {
            return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS);
        }
        const result = await this.findOne('studentGigs', {
            gigId: gig._id,
            userId: params.studentId
        }, {}, {}, [
            {
                path: 'userId',
                select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode'
            }
        ]);
        result.gigId = gig;
        return result;
    }
    async applyToGig(params) {
        try {
            const data = {
                gigId: params.gigId,
                userId: params.userData,
                status: models_1.GigStatus.Pending
            };
            const currentApplication = await this.findOne('studentGigs', {
                gigId: params.gigId,
                userId: params.userData,
            }, {}, {}, {});
            if (currentApplication) {
                return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.STUDENT_ALREADY_APPLIED);
            }
            await this.save('studentGigs', data);
            await this.findOneAndUpdate('users', { _id: params.userData._id }, { $inc: { 'jobsApplied': 1 } }, {});
            await this.findOneAndUpdate('gigs', { _id: params.gigId }, { $inc: { 'appliedUsers': 1 } }, {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    // Gets all of the clients applicants for the gigs that they specify
    async getAllApplicants(params) {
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
            }]);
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
                    from: config_1.CONSTANT.DB_MODEL_REF.GIGS,
                    localField: 'gigId',
                    foreignField: '_id',
                    as: 'gig'
                }
            },
        ];
        for (let applicant of applicants) {
            if (applicant.gigId.userId != params.userData._id) {
                return Promise.reject(studentGigConstant_1.MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS);
            }
        }
        return applicants;
    }
    async getMyGigs(params) {
        const gigs = await this.find('studentGigs', {
            status: {
                $ne: models_1.GigStatus.Pending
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
        ]);
        const pendingGigs = await this.find('gigs', {
            userId: params.userData._id,
            status: models_1.GigStatus.Pending
        }, {}, {}, {}, {}, {});
        return [...gigs, ...pendingGigs.map(item => (Object.assign(Object.assign({}, item), { gigId: item })))];
    }
    async getMyStudentGigs(params) {
        const gigs = await this.find('studentGigs', {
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
        });
        return gigs;
    }
}
exports.StudentGigDao = StudentGigDao;
exports.studentGigDao = new StudentGigDao();
//# sourceMappingURL=studentGigDao.js.map