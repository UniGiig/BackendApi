"use strict";

import * as notificationConstant from "./notificationConstant";
import { notificationDao } from "./NotificationDao";
import * as config from "./../../../config";
import { ListingRequest, TokenData } from "../../../interface";
import { NotificationRequest } from "./NotificationRequest";
import * as push from "../../../utils/notificationManager";

export class NotificationController {

	/**
	 * @function notificationList
	 */
	async notificationList (params: ListingRequest, tokenData: TokenData) {
		try {
			const step1 = await notificationDao.notificationList(params, tokenData);
			const unreadNotifications = await notificationDao.unreadUserNotificationCount(tokenData._id);

			return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_LIST({ "notificationList": step1, "unreadNotifications": unreadNotifications });
		} catch (error) {
			throw error;
		}
	};

	/**
	 * @function hawkerReadNotification
	 */
	async userReadNotification (params: NotificationRequest.ReadNotification, tokenData: TokenData) {
		try {
			const notification = await notificationDao.readUserNotification(params, tokenData);
			const unreadNotifications = await notificationDao.unreadUserNotificationCount(tokenData._id);

			return config.MESSAGES.SUCCESS.DEFAULT({"notification": notification,"unreadNotifications": unreadNotifications});
		} catch (error) {
			throw error;
		}
	};

	/**
	 * @function deleteHawkerNotification
	 */
	async deleteUserNotification (params: NotificationRequest.ReadNotification, tokenData: TokenData) {
		try {
			await notificationDao.deleteUserNotification(params, tokenData);
			const unreadNotifications = await notificationDao.unreadUserNotificationCount(tokenData._id);

			return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_DELETED({"unreadNotifications": unreadNotifications});
		} catch (error) {
			throw error;
		}
	};

	/**
	 * @function deleteHawkerNotifications
	 */
	async deleteUserNotifications (params: NotificationRequest.ReadNotification, tokenData: TokenData) {
		try {
			await notificationDao.deleteUserAllNotification(params, tokenData);
			const unreadNotifications = await notificationDao.unreadUserNotificationCount(tokenData._id);

			return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_DELETED({"unreadNotifications": unreadNotifications});
		} catch (error) {
			throw error;
		}
	};

	/**
	 * @function deleteHawkerNotifications
	 */
	async adminNotificationCount (params: NotificationRequest.ReadNotification, tokenData: TokenData) {
		try {

			const unreadNotifications = await notificationDao.unreadAdminNotificationCount();

			return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_LIST({"unreadNotifications": unreadNotifications});
		} catch (error) {
			throw error;
		}
	};

	async sendPushNotification (params) {
		try {

			delete params.userData;
			
			params.type =  config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE;
			params.userType = config.CONSTANT.ACCOUNT_LEVEL.USER;
;
            push.sendUserRequestPush(params);

			return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_SENT({});
		} catch (error) {
			throw error;
		}
	};

} 


export const notificationController = new NotificationController();