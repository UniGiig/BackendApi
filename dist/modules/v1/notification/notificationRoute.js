"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationRoute = void 0;
const routes_1 = require("../../../routes/routes");
const response_1 = require("../../../utils/response");
const notificationController_1 = require("./notificationController");
const AuthToken_1 = require("../../../middleware/AuthToken");
const notificationValidator = require("./notificationValidator");
class NotificationRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!NotificationRoute.instance) {
            NotificationRoute.instance = new NotificationRoute();
        }
        return NotificationRoute.instance.router;
    }
    init() {
        this.router.get("/list", notificationValidator.validateNotificationList, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await notificationController_1.notificationController.notificationList(req.query, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/read-notification", notificationValidator.validateReadNotification, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await notificationController_1.notificationController.userReadNotification(req.body, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.delete("/delete-notification", notificationValidator.validateReadNotification, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await notificationController_1.notificationController.deleteUserNotification(req.body, req.body.userData);
                console.log(result);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.delete("/delete-notifications", AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await notificationController_1.notificationController.deleteUserNotifications(req.body, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        /**
         * Admin Notification Count
         */
        this.router.get("/notification-count", AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await notificationController_1.notificationController.adminNotificationCount(req.body, req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/chat-push", notificationValidator.validateChatPush, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await notificationController_1.notificationController.adminNotificationCount(req.body, req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.NotificationRoute = NotificationRoute;
NotificationRoute.path = '/notification';
//# sourceMappingURL=notificationRoute.js.map