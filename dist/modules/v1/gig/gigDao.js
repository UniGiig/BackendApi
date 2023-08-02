"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigDao = exports.GigDao = void 0;
const base_1 = require("../base");
const gigModel_1 = require("./gigModel");
class GigDao extends base_1.BaseDao {
    async addGig(params) {
        await this.save("gigs", Object.assign(Object.assign({}, params), { userData: undefined, userId: params.userData._id }));
    }
    async getGigs(params) {
        let gigs;
        if (params.id) {
            gigs = await this.findOne('gigs', { _id: params.id }, {}, {}, '');
            console.log(gigs);
            if (gigs.userId && typeof gigs.userId !== 'string') {
                const user = gigs.userId;
                console.log(gigs);
                delete gigs.userId;
                console.log(user);
                gigs.userData = {
                    id: user._id,
                    name: user.firstName
                };
            }
            gigs = Array(gigs);
        }
        else {
            gigs = await this.findLean('gigs', {}, {}, {});
        }
        gigs.map(data => {
            if (data.isShowMobileNo) {
                delete data.mobileNo;
            }
            if (!data.isPriceNegotiable) {
                delete data.price;
            }
            if (!data.isShowLocation) {
                delete data.address;
            }
            return data;
        });
        return gigs;
    }
    async getMyGigs(params) {
        return await this.findLean('gigs', { userId: params.userData._id }, {}, {});
    }
    async hireApplicants(params) {
        // Overdo the number of conditions
        // We want to make sure that all of the conditions are right
        const gig = await this.findOne('gigs', {
            _id: params.gigId,
            status: gigModel_1.GigStatus.Pending
        }, {}, {}, {});
        const studentGig = await this.findOne('studentGigs', {
            gigId: params.gigId,
            userId: params.applicantId,
            status: gigModel_1.GigStatus.Pending
        }, {}, {}, {});
        // Set the status to scheduled
        gig.status = gigModel_1.GigStatus.Scheduled;
        studentGig.status = gigModel_1.GigStatus.Scheduled;
        await gig.save();
        await studentGig.save();
        await this.deleteMany('studentGigs', {
            gigId: params.gigId,
            studentId: {
                $ne: params.applicantId
            },
            // This ensures that the documents were created and modified correctly
            // If I don't do this, it will delete any arguments that may have been incorrectly made.
            status: gigModel_1.GigStatus.Past
        });
    }
}
exports.GigDao = GigDao;
exports.gigDao = new GigDao();
//# sourceMappingURL=gigDao.js.map