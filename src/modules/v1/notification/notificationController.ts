"use strict";

import * as notificationConstant from "./notificationConstant";
import { notificationDao } from "./NotificationDao";
import * as config from "./../../../config";
import { ListingRequest, TokenData } from "../../../interface";
import { NotificationRequest } from "./NotificationRequest";

export class NotificationController {

	/**
	 * @function notificationList
	 */
	async notificationList (params: ListingRequest, tokenData: TokenData) {
		try {
			const step1 = await notificationDao.notificationList(params, tokenData);
			const notificationUnreadCount = await notificationDao.unreadUserNotificationCount(tokenData.userId);

			return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_LIST({ "notificationList": step1, "notificationUnreadCount": notificationUnreadCount });
		} catch (error) {
			throw error;
		}
	};

	/**
	 * @function hawkerReadNotification
	 */
	async userReadNotification (params: NotificationRequest.ReadNotification, tokenData: TokenData) {
		try {
			await notificationDao.readUserNotification(params, tokenData);
			const notificationUnreadCount = await notificationDao.unreadUserNotificationCount(tokenData.userId);

			return config.MESSAGES.SUCCESS.DEFAULT({"notificationUnreadCount": notificationUnreadCount});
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
			const notificationUnreadCount = await notificationDao.unreadUserNotificationCount(tokenData.userId);

			return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_DELETED({"notificationUnreadCount": notificationUnreadCount});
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
			const notificationUnreadCount = await notificationDao.unreadUserNotificationCount(tokenData.userId);

			return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_DELETED({"notificationUnreadCount": notificationUnreadCount});
		} catch (error) {
			throw error;
		}
	};

	/**
	 * @function deleteHawkerNotifications
	 */
	async adminNotificationCount (params: NotificationRequest.ReadNotification, tokenData: TokenData) {
		try {

			const notificationUnreadCount = await notificationDao.unreadAdminNotificationCount();

			return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_LIST({"notificationUnreadCount": notificationUnreadCount});
		} catch (error) {
			throw error;
		}
	};

} 


export const notificationController = new NotificationController();