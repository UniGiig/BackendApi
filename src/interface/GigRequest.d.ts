import { UserData } from "./Shared";

export declare namespace GigRequest {
    interface PostGig extends UserData {
        title: string;
        description?: string;
        category: string;
        
        address: string;
        
        price: number;
        isPriceNegotiable?: boolean

        isShowMobileNo: boolean;
        isShowLocation: boolean;

        comment?: string;

        dateTime: Date
        endDateTime: Date
        isDateTimeFlexible: boolean
    }

    interface HireApplicant extends UserData {
        gigId: string;
        applicantId: string;
    }
}