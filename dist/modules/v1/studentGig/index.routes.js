"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentGigRoute = void 0;
const AuthToken_1 = require("../../../middleware/AuthToken");
const routes_1 = require("../../../routes/routes");
const studentGigValidator = require("./studentGigValidator");
const response_1 = require("../../../utils/response");
const studentGigController_1 = require("./studentGigController");
const userAccess_1 = require("../../../middleware/userAccess");
const models_1 = require("../models");
class StudentGigRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        if (!StudentGigRoute.instance) {
            StudentGigRoute.instance = new StudentGigRoute();
        }
        return StudentGigRoute.instance.router;
    }
    init() {
        // Get all the applicants for a gig (client)
        this.router.get("/applicants", studentGigValidator.validateGetApplicants, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.client), async (req, res) => {
            try {
                const result = await studentGigController_1.studentGigController.getApplicants(req.query, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // Get a specific applicant for a gig (client)
        this.router.get("/applicant", studentGigValidator.validateGet, studentGigValidator.validateGetApplicant, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.client), async (req, res) => {
            try {
                const result = await studentGigController_1.studentGigController.getApplicant(req.query, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // Apply to a gig(student)
        this.router.post("/apply", studentGigValidator.validateApply, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.student), async (req, res) => {
            try {
                const result = await studentGigController_1.studentGigController.applyToGig(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // FIXME: Inefficent
        // This route has been transformed to getting all of the applicants for a some specified gigs (used in my gigs screen)
        this.router.get('/client/mine', studentGigValidator.validateGet, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.client), async (req, res) => {
            try {
                const params = Object.assign(Object.assign({}, req.body), req.query);
                const result = await studentGigController_1.studentGigController.getMyGigs(params);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // Get all of the student's gigs that they have applied to (my gigs screen)
        this.router.get('/student/mine', studentGigValidator.validateGet, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.student), async (req, res) => {
            try {
                const result = await studentGigController_1.studentGigController.getMyStudentGigs(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // route to show interest and create a studentGig
        this.router.post("/show-interest", studentGigValidator.validateShowInterest, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.student), async (req, res) => {
            try {
                const result = await studentGigController_1.studentGigController.showInterestInGig(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // route to update chat status of a student applied gig
        this.router.put('/chat-status', studentGigValidator.validateUpdateChatStatus, AuthToken_1.auth.UserAuth, 
        // userAccess.activeUserType(UserType.student || UserType.client),
        async (req, res) => {
            try {
                const { gigId, userId, chatStatus } = req.body;
                const result = await studentGigController_1.studentGigController.updateChatStatus({ gigId, userId, chatStatus });
                // console.log("Result:",result)
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
    }
}
exports.StudentGigRoute = StudentGigRoute;
StudentGigRoute.path = '/studentGig';
//# sourceMappingURL=index.routes.js.map