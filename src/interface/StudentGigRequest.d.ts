import { UserData } from "./Shared";

export declare namespace StudentGigRequest {
    interface GetAllApplicants extends UserData {
        gigs: Array<string>
    }

    interface ApplyGig extends UserData {
        gigId: string,
        userId: string,
        whyHireMe: string,
        chatStatus: string
    }

    interface showInterestInGig extends UserData {
        gigId: string,
    }
}