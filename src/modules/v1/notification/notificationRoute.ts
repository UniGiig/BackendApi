"use strict";

import { BaseRoute } from '../../../routes/routes';
import { handleError, sendResp } from "../../../utils/response";
import { notificationController } from "./notificationController";
import { auth } from "../../../middleware/AuthToken";
import * as tokenManager from "../../../utils/tokenManager";
import * as notificationValidator from "./notificationValidator";

export class NotificationRoute extends BaseRoute {

    public static path = '/notification';
    private static instance: NotificationRoute;

    private constructor() {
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

    private init() {

        this.router.get("/list",
            notificationValidator.validateNotificationList,
            auth.UserAuth,
            async (req: any, res: any) => {
                try {
                    let result = await notificationController.notificationList(req.query, req.body.userData)
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
            });

        this.router.put("/read-notification",
            notificationValidator.validateReadNotification,
            auth.UserAuth,
            async (req: any, res: any) => {
                try {
                    let result = await notificationController.userReadNotification(req.body, req.body.userData)
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
            });

        this.router.delete("/delete-notification",
            notificationValidator.validateReadNotification,
            auth.UserAuth,
            async (req: any, res: any) => {
                try {
                    let result = await notificationController.deleteUserNotification(req.body, req.body.userData);
                    console.log(result);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
            });

        this.router.delete("/delete-notifications",
            auth.UserAuth,
            async (req: any, res: any) => {
                try {
                    let result = await notificationController.deleteUserNotifications(req.body, req.body.userData);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
            });

        /**
         * Admin Notification Count
         */
        this.router.get("/notification-count",
            auth.adminAuth,
            async (req: any, res: any) => {
                try {
                    let result = await notificationController.adminNotificationCount(req.body, req.body.adminData)
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
            });

        this.router.post("/chat-push",
            notificationValidator.validateChatPush,
            auth.UserAuth,
            async (req: any, res: any) => {
                try {
                    let result = await notificationController.adminNotificationCount(req.body, req.body.adminData)
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
            });

    }
}