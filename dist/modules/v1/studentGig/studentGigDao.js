"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentGigDao = exports.StudentGigDao = void 0;
const config_1 = require("../../../config");
const base_1 = require("../base");
const studentGigConstant_1 = require("./studentGigConstant");
const config = require("../../../config");
class StudentGigDao extends base_1.BaseDao {
    async getApplicants(params, userData) {
        return await this.find('studentGigs', { gigId: params.gigId }, {}, {}, {}, {}, {
            path: 'userId',
            select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode pushNotificationKey isPushNotification'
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
                select: 'firstName lastName profilePicture aboutYourSelf jobsCompleted userType zipcode pushNotificationKey isPushNotification'
            }
        ]);
        result.gigId = gig;
        return result;
    }
    async findStudentGig(params) {
        try {
            const query = {};
            query.gigId = params.gigId;
            query.userId = params.userData._id;
            query.status = { $ne: config.CONSTANT.GIG_STATUS.CANCELLED };
            return await this.findOneLean('studentGigs', query, {}, {});
        }
        catch (err) {
            throw err;
        }
    }
    async showInterestInGig(params) {
        try {
            const data = {
                gigId: params.gigId,
                userId: params.userData._id,
            };
            const result = await this.findOneLean('studentGigs', data, {}, {});
            if (!result) {
                console.log("gig save data =>", data);
                return await this.save('studentGigs', data);
            }
            else
                return studentGigConstant_1.MESSAGES.ERROR.STUDENT_ALREADY_INTERESTED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async applyToGig(params) {
        try {
            let updates = {
                whyHireMe: params === null || params === void 0 ? void 0 : params.whyHireMe,
                status: config.CONSTANT.GIG_STATUS.APPLIED
            };
            const result = await this.findOneAndUpdate('studentGigs', { gigId: params.gigId, userData: { _id: params.userId } }, updates, {});
            // If StudentGig doesn't exist, then create new entry
            if (!result) {
                let data = {
                    gigId: params.gigId,
                    userId: params.userData,
                    whyHireMe: params === null || params === void 0 ? void 0 : params.whyHireMe,
                    status: config.CONSTANT.GIG_STATUS.APPLIED
                };
                console.log("gig save data =>", data);
                await this.save('studentGigs', data);
            }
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
                $ne: config_1.CONSTANT.GIG_STATUS.APPLIED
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
            status: config_1.CONSTANT.GIG_STATUS.ACTIVE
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
    async updateMyStudentGigs(params, update) {
        const { userId, gigId } = params;
        return await this.findOneAndUpdate('studentGigs', { userId: userId, gigId: gigId }, update, {});
    }
}
exports.StudentGigDao = StudentGigDao;
exports.studentGigDao = new StudentGigDao();
//# sourceMappingURL=studentGigDao.js.map