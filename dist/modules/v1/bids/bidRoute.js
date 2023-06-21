"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BidRoute = void 0;
const routes_1 = require("../../../routes/routes");
const response_1 = require("../../../utils/response");
const AuthToken_1 = require("../../../middleware/AuthToken");
const userValidator = require("./bidValidator");
const bidController_1 = require("./bidController");
class BidRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!BidRoute.instance) {
            BidRoute.instance = new BidRoute();
        }
        return BidRoute.instance.router;
    }
    init() {
        this.router.post("/add", userValidator.validateAddBid, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                // delete tokenData["status"];
                const result = await bidController_1.bidController.add(req.body, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/update", userValidator.validateAddBid, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                // delete tokenData["status"];
                const result = await bidController_1.bidController.add(req.body, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/list", userValidator.validatelisting, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                // delete tokenData["status"];
                const result = await bidController_1.bidController.list(Object.assign(Object.assign({}, req.body.adminData), req.query));
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/product/list", userValidator.validatelisting, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                //delete tokenData["status"];
                const result = await bidController_1.bidController.productlist(req.query, req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        // used to get product details for user
        this.router.get("/user/detail/:Id", async (req, res) => {
            try {
                const result = await bidController_1.bidController.bidDetails(Object.assign(Object.assign({}, req.query), req.params));
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/detail/:Id", userValidator.validatelisting, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const params = req.params;
                const tokenData = req.body.adminData;
                const result = await bidController_1.bidController.bidDetailAdmin(params, tokenData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.BidRoute = BidRoute;
BidRoute.path = '/bid';
//# sourceMappingURL=bidRoute.js.map