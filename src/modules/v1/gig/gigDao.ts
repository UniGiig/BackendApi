import { GigRequest } from "../../../interface/GigRequest";
import { BaseDao } from "../base";
import { MESSAGES } from "./gigConstant";
import { GigStatus, IGig } from "./gigModel";
import mongoose from "mongoose";

export class GigDao extends BaseDao {

    async addGig(params: GigRequest.PostGig) {
        await this.save("gigs", {
            ...params,
            userData: undefined,
            userId: params.userData._id
        })
    }

    async getGigs(params) {
        let gigs: any[];
        if (params.id) {
            // gigs = await this.findOne('gigs', {_id: params.id}, {}, {}, '')
            gigs = await this.findOne('gigs', { _id: params.id }, {}, {}, {
                path: 'userId',
                select: '_id firstName'
            })
            console.log(gigs)
            gigs = Array(gigs)
        } else {
            gigs = await this.findLean('gigs', {}, {}, {})
        }

        gigs = gigs.map(data => {
            if (data.isShowMobileNo) {
                delete data.mobileNo
            }
            if (!data.isPriceNegotiable) {
                delete data.price
            }
            if (!data.isShowLocation) {
                delete data.address
            }
            return data
        });
        return gigs
    }

    async gigsList(params) {
        try {
            const aggPipe: any = [];

            if (params.id) { 
                aggPipe.push({
                    $match: {
                        _id: new mongoose.Types.ObjectId(params.id)
                    }
                })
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
                                            { "$eq": ["$_id", "$$userId"]} ]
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
            })

            return await this.paginate("gigs", aggPipe, params.limit, params.pageNo)
        } catch (err) {
            throw err;
        }
    }

    async getMyGigs(params) {
        return await this.find('gigs', { userId: params.userData._id }, {}, {}, {}, {
            pageNo: params.pageNo || 1,
            limit: params.limit || 20,
        }, {})
    }

    async hireApplicants(params: GigRequest.HireApplicant) {
        // Overdo the number of conditions
        // We want to make sure that all of the conditions are right
        const gig: IGig = await this.findOne('gigs', {
            _id: params.gigId,
            status: GigStatus.Pending
        }, {}, {}, {})

        const studentGig = await this.findOne('studentGigs', {
            gigId: params.gigId,
            userId: params.applicantId,
            status: GigStatus.Pending
        }, {}, {}, {})

        if (!gig || !studentGig) {
            console.log(gig)
            console.log(studentGig)
            return Promise.reject(MESSAGES.ERROR.INVALID_DATA)
        }

        // Set the status to scheduled
        gig.status = GigStatus.Scheduled
        studentGig.status = GigStatus.Scheduled

        await gig.save()
        await studentGig.save()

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

export const gigDao = new GigDao()