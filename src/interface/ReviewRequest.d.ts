import { UserData } from "./Shared";

export declare namespace ReviewRequest {
    interface SubmitReview extends UserData {
        studentId?: string;
        clientId?: string;
        userId?: string;
        rating: number;
        review?: string;
        clientRating: number;
        clientReview?: string;
        userRating: number;
        userReview?: string;
        gigId: string;
    }
}