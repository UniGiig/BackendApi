import { UserData } from "./Shared";

export declare namespace ReviewRequest {
    interface SubmitReview extends UserData {
        studentId?: string;
        clientId?: string;
        userId?: string;
        rating: number;
        review?: string;
        gigId: string;
    }
}