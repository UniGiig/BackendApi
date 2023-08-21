import { studentGigDao } from "./studentGigDao";
import { MESSAGES } from "./studentGigConstant";
import { AuthParams, StudentGigRequest } from "../../../interface";

export class SavedGigController {
    async getApplicants(params, userData: AuthParams) {
        try {
            return await studentGigDao.getApplicants(params, userData)
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getApplicant(params, userData: AuthParams) {
        try {
            return await studentGigDao.getApplicant(params, userData)
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async applyToGig(params: StudentGigRequest.ApplyGig) {
        try {
            await studentGigDao.applyToGig(params)

            return MESSAGES.SUCCESS.STUDENT_APPLIED
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getMyGigs(params) {
        try {
            return await studentGigDao.getAllApplicants(params)
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getMyStudentGigs(params) {
        try {
            return await studentGigDao.getMyStudentGigs(params)
        } catch (error) {
            return Promise.reject(error)
        }
    }
}

export const studentGigController = new SavedGigController();