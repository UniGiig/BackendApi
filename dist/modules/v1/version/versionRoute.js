"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VersionRoute = void 0;
const versionController_1 = require("./versionController");
const versionValidator = require("./versionValidator");
const routes_1 = require("../../../routes/routes");
const response_1 = require("../../../utils/response");
class VersionRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!VersionRoute.instance) {
            VersionRoute.instance = new VersionRoute();
        }
        return VersionRoute.instance.router;
    }
    init() {
        this.router.post("/version", versionValidator.validateAddEditVersion, 
        // auth.adminAuth,
        async (req, res) => {
            try {
                let result = await versionController_1.versionController.addVersion(req.body, req.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/version", versionValidator.validateVersionList, 
        // auth.adminAuth,
        async (req, res) => {
            try {
                let result = await versionController_1.versionController.versionList(req.query, req.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.delete("/version/{versionId}", versionValidator.validateVersionList, 
        // auth.adminAuth,
        async (req, res) => {
            try {
                let result = await versionController_1.versionController.deleteVersion(req.params, req.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/version/details", versionValidator.validateVersionId, 
        //auth.adminAuth,
        async (req, res) => {
            try {
                let result = await versionController_1.versionController.versionDetails(req.query, req.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/version/{versionId}", versionValidator.validateVersionId, 
        //auth.adminAuth,
        async (req, res) => {
            try {
                let result = await versionController_1.versionController.editVersion(Object.assign(Object.assign({}, req.params), req.body), req.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/app/verison", 
        //auth.adminAuth,
        async (req, res) => {
            try {
                let payload = req.headers;
                let result = await versionController_1.versionController.getAppVersion(Object.assign({}, payload));
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.VersionRoute = VersionRoute;
VersionRoute.path = '/version';
//# sourceMappingURL=versionRoute.js.map