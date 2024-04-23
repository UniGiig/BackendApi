import { UserData } from "./Shared";

export declare namespace GigRequest {
    interface PostGig extends UserData {
        _id?: string;
        gigId?: string;
        title: string;
        description?: string;
        category: string;
        
        address: string;

        price: number;
        isPriceNegotiable?: boolean

        isShowMobileNo: boolean;
        isShowLocation: boolean;

        recurringType?: string;
        comment?: string;
        userId?: string;
        dateTime: Date;
        endDateTime: Date;
        isDateTimeFlexible: boolean;
        isEndDate: boolean;
    }

    interface HireApplicant extends UserData {
        gigId: string;
        applicantId: string;
    }
}