import { GigRequest } from "../../../interface/GigRequest";
import { BaseDao } from "../base";
import { GigStatus, IGig, gigs } from "./gigModel";

export class GigDao extends BaseDao {

    async addGig (params: GigRequest.PostGig) {
        await this.save("gigs", {
            ...params,
            userData: undefined,
            userId: params.userData._id
        })
    }

    async studentHome () {
        let gigs = await this.findLean('gigs', {}, {}, {})
        gigs.map(data => {
            if (data.isShowMobileNo) {
                data.mobileNo = ''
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

    async hireApplicants(params: GigRequest.HireApplicant) {
        // Overdo the number of conditions
        // We want to make sure that all of the conditions are right
        const gig: IGig = await this.findOne('gigs', {
            _id: params.gigId,
            status: GigStatus.Pending
        }, {}, {}, {})

        const studentGig = await this.findOne('studentGigs', {
            gigId: params.gigId,
            studentId: params.applicantId,
            status: GigStatus.Pending
        }, {}, {}, {})

        // Set the status to scheduled
        gig.status = GigStatus.Scheduled
        studentGig.status = GigStatus.Scheduled

        await gig.save()
        await studentGig.save()

        await this.deleteMany('studentGigs', {
            gigId: params.gigId,
            studentId: {
                $ne: params.applicantId
            },
            // This ensures that the documents were created and modified correctly
            // If I don't do this, it will delete any arguments that may have been incorrectly made.
            status: GigStatus.Past
        })
    }
}

export const gigDao = new GigDao()