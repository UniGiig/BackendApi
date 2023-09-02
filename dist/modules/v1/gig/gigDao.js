"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigDao = exports.GigDao = void 0;
const base_1 = require("../base");
const gigConstant_1 = require("./gigConstant");
const gigModel_1 = require("./gigModel");
const mongoose_1 = require("mongoose");
class GigDao extends base_1.BaseDao {
    async addGig(params) {
        await this.save("gigs", Object.assign(Object.assign({}, params), { userData: undefined, userId: params.userData._id }));
    }
    async getGigs(params) {
        let gigs;
        if (params.id) {
            // gigs = await this.findOne('gigs', {_id: params.id}, {}, {}, '')
            gigs = await this.findOne('gigs', { _id: params.id }, {}, {}, {
                path: 'userId',
                select: '_id firstName'
            });
            console.log(gigs);
            gigs = Array(gigs);
        }
        else {
            gigs = await this.findLean('gigs', {}, {}, {});
        }
        gigs = gigs.map(data => {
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
    async gigsList(params) {
        try {
            const aggPipe = [];
            if (params.id) {
                aggPipe.push({
                    $match: {
                        _id: new mongoose_1.default.Types.ObjectId(params.id)
                    }
                });
            }
            aggPipe.push({
                $lookup: {
                    from: "users",
                    let: { userId: "$userId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$userId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "client"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$client",
                    preserveNullAndEmptyArrays: true
                }
            });
            return await this.paginate("gigs", aggPipe, params.limit, params.pageNo);
        }
        catch (err) {
            throw err;
        }
    }
    async getMyGigs(params) {
        return await this.find('gigs', { userId: params.userData._id }, {}, {}, {}, {
            pageNo: params.pageNo || 1,
            limit: params.limit || 20,
        }, {});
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
        if (!gig || !studentGig) {
            console.log(gig);
            console.log(studentGig);
            return Promise.reject(gigConstant_1.MESSAGES.ERROR.INVALID_DATA);
        }
        // Set the status to scheduled
        gig.status = gigModel_1.GigStatus.Scheduled;
        studentGig.status = gigModel_1.GigStatus.Scheduled;
        await gig.save();
        await studentGig.save();
        /*
        await this.updateMany('studentGigs', {
            gigId: params.gigId,
            studentId: {
                $ne: params.applicantId
            },
            // This ensures that the documents were created and modified correctly
            // If I don't do this, it will delete any arguments that may have been incorrectly made.
            status: GigStatus.Pending
        }, {
            status: GigStatus.Past
        }, {})*/
    }
}
exports.GigDao = GigDao;
exports.gigDao = new GigDao();
//# sourceMappingURL=gigDao.js.map