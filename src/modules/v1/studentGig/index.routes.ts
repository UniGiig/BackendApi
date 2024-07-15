import { auth } from "../../../middleware/AuthToken";
import { BaseRoute } from "../../../routes/routes";
import * as studentGigValidator from "./studentGigValidator";
import { handleError, sendResp } from "../../../utils/response";
import { studentGigController } from "./studentGigController";
import { userAccess } from "../../../middleware/userAccess";
import { UserType } from "../models";

export class StudentGigRoute extends BaseRoute {

    public static path = '/studentGig'
    public static instance: StudentGigRoute;

    private constructor() {
        super()
        this.init()
    }

    static get router() {
        if (!StudentGigRoute.instance) {
            StudentGigRoute.instance = new StudentGigRoute()
        }
        return StudentGigRoute.instance.router
    }

    private init() {
        // Get all the applicants for a gig (client)
        this.router.get("/applicants",
            studentGigValidator.validateGetApplicants,
            auth.UserAuth,
            userAccess.activeUserType(UserType.client),
            async (req, res) => {
                try {
                    const result = await studentGigController.getApplicants(req.query, req.body.userData)
                    return sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            }
        )

        // Get a specific applicant for a gig (client)
        this.router.get("/applicant",
            studentGigValidator.validateGet,
            studentGigValidator.validateGetApplicant,
            auth.UserAuth,
            userAccess.activeUserType(UserType.client),
            async (req, res) => {
                try {
                    const result = await studentGigController.getApplicant(req.query, req.body.userData)
                    return sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            }
        )

        // Apply to a gig(student)
        this.router.post("/apply",
            studentGigValidator.validateApply,
            auth.UserAuth,
            userAccess.activeUserType(UserType.student),
            async (req, res) => {
                try {
                    const result = await studentGigController.applyToGig(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            }
        )

        // FIXME: Inefficent
        // This route has been transformed to getting all of the applicants for a some specified gigs (used in my gigs screen)
        this.router.get('/client/mine',
            studentGigValidator.validateGet,
            auth.UserAuth,
            userAccess.activeUserType(UserType.client),
            async (req, res) => {
                try {
                    const params = {
                        ...req.body,
                        ...req.query
                    }
                    const result = await studentGigController.getMyGigs(params)
                    return sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })

        // Get all of the student's gigs that they have applied to (my gigs screen)
        this.router.get('/student/mine',
            studentGigValidator.validateGet,
            auth.UserAuth,
            userAccess.activeUserType(UserType.student),
            async (req, res) => {
                try {
                    const result = await studentGigController.getMyStudentGigs(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })

        // route to show interest and create a studentGig
        this.router.post("/show-interest",
            studentGigValidator.validateShowInterest,
            auth.UserAuth,
            userAccess.activeUserType(UserType.student),
            async (req, res) => {
                try {
                    const result = await studentGigController.showInterestInGig(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            }
        )

        // route to update chat status of a student applied gig
        this.router.put('/chat-status',
            studentGigValidator.validateUpdateChatStatus,
            auth.UserAuth,
            // userAccess.activeUserType(UserType.student || UserType.client),
            async (req,res) => {
                try {
                    const result = await studentGigController.updateChatStatus(req.body)
                    console.log("Result:",result)
                    return sendResp(res,result)
                } catch (error) {
                    handleError(res,error)
                }

        })
    }
}