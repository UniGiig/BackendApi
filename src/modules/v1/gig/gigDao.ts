import { GigRequest } from "../../../interface/GigRequest";
import { BaseDao } from "../base";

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
}

export const gigDao = new GigDao()