"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OfferRoute = void 0;
const routes_1 = require("../../../routes/routes");
const offerValidator = require("./offerValidator");
const response_1 = require("../../../utils/response");
const offerController_1 = require("./offerController");
const AuthToken_1 = require("../../../middleware/AuthToken");
class OfferRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!OfferRoute.instance) {
            OfferRoute.instance = new OfferRoute();
        }
        return OfferRoute.instance.router;
    }
    init() {
        // Admin Offers List
        this.router.get("/list", offerValidator.validateAdminOfferList, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await offerController_1.offerController.adminOffersList(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        // Create Offers by admin
        this.router.post("/add-offer", offerValidator.validateAddOffers, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await offerController_1.offerController.createOffers(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/edit-offer", offerValidator.validateAddOffers, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await offerController_1.offerController.editOffer(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        // Get Offers detail by admin
        this.router.get("/detail/:Id", AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await offerController_1.offerController.offerDetail(req.params);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        // Delete Offers by admin
        this.router.delete("/remove/:offerId", offerValidator.validateLoginWithOtp, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                let result = await offerController_1.offerController.deleteOfferUser(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/action/:Id", offerValidator.validateAction, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await offerController_1.offerController.offerAction(Object.assign(Object.assign({}, req.body), req.params), req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/apply", AuthToken_1.auth.UserAuth, offerValidator.validateOffer, async (req, res) => {
            try {
                let result = await offerController_1.offerController.verifyOffer(req.body.userData);
                console.log(result);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/users", AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await offerController_1.offerController.offersList(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/added/user", offerValidator.validateAddedUsers, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await offerController_1.offerController.offerAddedUser(req.query);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/non-added/user", offerValidator.validateNonAddedUsers, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await offerController_1.offerController.offerNonAddedUser(req.query);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.OfferRoute = OfferRoute;
OfferRoute.path = '/offer';
//# sourceMappingURL=index.routes.js.map