import { NextFunction, Request, Response } from "express";
import { handleError, sendResp } from "../utils/response";
import { CustomException } from "../config/customException";
import { UserType } from "../modules/v1/models";
import { CONSTANT } from "../config";
let customException = new CustomException();

export class UserAccess {

    constructor() {
    }

    allowList(...roles: string[]) {
        return (
            async (req: Request, res: Response, next: NextFunction) => {
                try {
                    if (!(req.body.userData.status in roles)) {
                        throw customException.accessDeniedException()
                    }
                    next();
                } catch (err) {
                    return handleError(res, err);
                }
            }
        )
    }

    userType(user: UserType) {
        return (
            async (req: Request, res: Response, next: NextFunction) => {
                try {
                    if (user !== req.body.userData.userType) {
                        throw customException.accessDeniedException()
                    }
                    next();
                } catch (err) {
                    return handleError(res, err);
                }
            }
        )
    }

    // Should be used in most flows
    activeUserType(user: UserType) {
        return (
            async (req: Request, res: Response, next: NextFunction) => {
                try {
                    if (user !== req.body.userData.userType) {
                        throw customException.accessDeniedException()
                    }
                    if (!(req.body.userData.status === CONSTANT.STATUS.ACTIVE)) {
                        throw customException.accessDeniedException()
                    }
                    next();
                } catch (err) {
                    return handleError(res, err);
                }
            }
        )
    }
}

export const userAccess = new UserAccess();