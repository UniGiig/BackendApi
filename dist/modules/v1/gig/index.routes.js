"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GigRoute = void 0;
const AuthToken_1 = require("../../../middleware/AuthToken");
const routes_1 = require("../../../routes/routes");
const gigValidator = require("./gigValidator");
const response_1 = require("../../../utils/response");
const gigController_1 = require("./gigController");
const userAccess_1 = require("../../../middleware/userAccess");
const models_1 = require("../models");
class GigRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        if (!GigRoute.instance) {
            GigRoute.instance = new GigRoute();
        }
        return GigRoute.instance.router;
    }
    init() {
        // Get all the gigs - used on student home page
        this.router.get("/", gigValidator.validateGetGig, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = await gigController_1.gigController.getGigs(Object.assign(Object.assign({}, req.query), req.body));
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // Get all the gigs - used on client home page
        this.router.get("/client/home", gigValidator.validateGetGig, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = await gigController_1.gigController.getClientHomeGigs(Object.assign(Object.assign({}, req.query), req.body));
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // Get the gig details    
        this.router.get("/detail/:Id", gigValidator.validateGetGig, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = await gigController_1.gigController.getGigDetail(Object.assign(Object.assign({}, req.params), req.body));
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // Update the gig details
        this.router.put("/", gigValidator.validateUpdateGig, AuthToken_1.auth.UserAuth, async (req, res) => {
            var _a;
            try {
                console.log("request body and params =>", req.query, req.body);
                const id = (_a = req === null || req === void 0 ? void 0 : req.query) === null || _a === void 0 ? void 0 : _a.id;
                const docs = await gigController_1.gigController.updateGig(id, req.body);
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/reschedule", gigValidator.validateRescheduleGig, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = await gigController_1.gigController.rescheduleGig(req.body);
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.get("/scheduled", gigValidator.validateGetGig, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = await gigController_1.gigController.getScheduledGigs(Object.assign(Object.assign({}, req.query), req.body));
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.get("/requests", gigValidator.validateGetGig, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = await gigController_1.gigController.getRequestsGigs(Object.assign(Object.assign({}, req.query), req.body));
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.get("/past", gigValidator.validateGetGig, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = await gigController_1.gigController.getPastGigs(Object.assign(Object.assign({}, req.query), req.body));
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.put("/cancel", gigValidator.validateCancelGig, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = await gigController_1.gigController.cancelGigs(req.body);
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.put("/mark-complete", gigValidator.markCompleteGig, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = await gigController_1.gigController.updateGigAsComplete(req.body);
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.put("/unlist", gigValidator.validateUnlistGig, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const docs = await gigController_1.gigController.unlistGigs(req.body);
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // Get all of the client's gigs
        this.router.get("/mine", gigValidator.validatePaginationInput, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.userType(models_1.UserType.client), async (req, res) => {
            try {
                const docs = await gigController_1.gigController.getMyGigs(Object.assign(Object.assign({}, req.query), req.body));
                (0, response_1.sendResp)(res, docs);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // Post a gig
        this.router.post("/", gigValidator.validatePostGigRequired, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.client), async (req, res) => {
            try {
                const newDoc = await gigController_1.gigController.postGig(req.body);
                (0, response_1.sendResp)(res, newDoc);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // Hire a student
        this.router.post("/hire", gigValidator.validateHireApplicant, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.client), async (req, res) => {
            try {
                const result = await gigController_1.gigController.hireApplicant(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.get("/expire-gig-cron", async (req, res) => {
            try {
                const result = await gigController_1.gigController.cancelGigCron();
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
    }
}
exports.GigRoute = GigRoute;
GigRoute.path = '/gig';
//# sourceMappingURL=index.routes.js.map