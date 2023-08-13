"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentGigDao = exports.StudentGigDao = void 0;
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
    async getMyGigs(params) {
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
                $ne: models_1.GigStatus.Pending
            }
        }, {}, {}, {}, {}, [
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
        }, {}, {}, {}, {}, {
            path: 'gigId',
            select: '-userId'
        });
        return gigs;
    }
}
exports.StudentGigDao = StudentGigDao;
exports.studentGigDao = new StudentGigDao();
//# sourceMappingURL=studentGigDao.js.map