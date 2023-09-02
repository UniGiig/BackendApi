import { UserData } from "./Shared";

export declare namespace ReviewRequest {
    interface SubmitReview extends UserData {
        studentId?: string;
        rating: number;
        review?: string;
        gigId: string;
    }
}