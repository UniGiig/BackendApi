import { auth } from "../../../middleware/AuthToken";
import { BaseRoute } from "../../../routes/routes";
import * as gigValidator from "./gigValidator";
import { handleError, sendResp } from "../../../utils/response";
import { gigController } from "./gigController";
import { userAccess } from "../../../middleware/userAccess";
import { UserType } from "../models";

export class GigRoute extends BaseRoute {

    public static path = '/gig'
    public static instance: GigRoute;

    private constructor() {
        super()
        this.init()
    }

    static get router() {
        if (!GigRoute.instance) {
            GigRoute.instance = new GigRoute()
        }
        return GigRoute.instance.router
    }

    private init() {

        // Get all the gigs - used on student home page
        this.router.get("/",
            gigValidator.validateGetGig,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = await gigController.getGigs({ ...req.query, ...req.body });
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        // Get all the gigs - used on client home page
        this.router.get("/client/home",
            gigValidator.validateGetGig,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = await gigController.getClientHomeGigs({ ...req.query, ...req.body });
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        // Get the gig details    
        this.router.get("/detail/:Id",
            gigValidator.validateGetGig,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = await gigController.getGigDetail({ ...req.params, ...req.body});
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })
        
        // Update the gig details
        this.router.put("/",
            gigValidator.validateUpdateGig,
            auth.UserAuth,
            async (req, res) => {
                try {
                    console.log("request body and params =>", req.query, req.body);
                    const id = req?.query?.id;
                    const docs = await gigController.updateGig(id, req.body);
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.post("/reschedule",
            gigValidator.validateRescheduleGig,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = await gigController.rescheduleGig(req.body);
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            });

        this.router.get("/scheduled",
            gigValidator.validateGetGig,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = await gigController.getScheduledGigs({ ...req.query, ...req.body })
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.get("/requests",
            gigValidator.validateGetGig,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = await gigController.getRequestsGigs({ ...req.query, ...req.body })
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.get("/past",
            gigValidator.validateGetGig,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = await gigController.getPastGigs({ ...req.query, ...req.body })
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.put("/cancel",
            gigValidator.validateCancelGig,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = await gigController.cancelGigs(req.body)
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.put("/mark-complete",
            gigValidator.markCompleteGig,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = await gigController.updateGigAsComplete(req.body)
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.put("/unlist",
        gigValidator.validateUnlistGig,
        auth.UserAuth,
        async (req, res) => {
            try {
                const docs = await gigController.unlistGigs(req.body)
                sendResp(res, docs)
            } catch (error) {
                handleError(res, error)
            }
        });

        // Get all of the client's gigs
        this.router.get("/mine",
            gigValidator.validatePaginationInput,
            auth.UserAuth,
            userAccess.userType(UserType.client),
            async (req, res) => {
                try {
                    
                    const docs = await gigController.getMyGigs({ ...req.query, ...req.body })
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        // Post a gig
        this.router.post("/",
            gigValidator.validatePostGigRequired,
            auth.UserAuth,
            userAccess.activeUserType(UserType.client),
            async (req, res) => {
                try {
                    const newDoc = await gigController.postGig(req.body)
                    sendResp(res, newDoc)
                } catch (error) {
                    handleError(res, error)
                }
            }
        )

        // Hire a student
        this.router.post("/hire",
            gigValidator.validateHireApplicant,
            auth.UserAuth,
            userAccess.activeUserType(UserType.client),
            async (req, res) => {
                try {
                    const result = await gigController.hireApplicant(req.body)
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.get("/expire-gig-cron",
            async (req, res) => {
                try {
                    const result = await gigController.cancelGigCron()
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })
    }
}