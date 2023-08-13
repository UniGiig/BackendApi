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
        this.router.get("/applicants", studentGigValidator.validateGetApplicants, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.client), async (req, res) => {
            try {
                const result = await studentGigController_1.studentGigController.getApplicants(req.query, req.body.userData);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/apply", studentGigValidator.validateApply, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.student), async (req, res) => {
            try {
                const result = await studentGigController_1.studentGigController.applyToGig(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.get('/client/mine', AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.client), async (req, res) => {
            try {
                const result = await studentGigController_1.studentGigController.getMyGigs(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.get('/student/mine', AuthToken_1.auth.UserAuth, userAccess_1.userAccess.activeUserType(models_1.UserType.student), async (req, res) => {
            try {
                const result = await studentGigController_1.studentGigController.getMyStudentGigs(req.body);
                (0, response_1.sendResp)(res, result);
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