"use strict";

import { BaseDao } from "../base/BaseDao";
import * as config from "../../../config";
import * as mongoose from "mongoose";

import {ListingRequest, TokenData } from "../../../interface";
import { NotificationRequest } from "./NotificationRequest";

export class NotificationDao extends BaseDao {

	/**
	 * @function addNotification
	 */
	async addNotification(params: NotificationRequest.Add, isPush?: true, isInApp?: true) {

		params.created = Date.now();
		if (params.senderId === "") {
			delete params.senderId;
		}
		console.log("Params For noti", params);
		return await this.save("notifications", params);
	}

	/**
	 * @function notificationList
	 */
	async notificationList(params: ListingRequest, tokenData: TokenData) {
		let aggPipe = [];
		let match = {};
		match["receiverId"] = new mongoose.Types.ObjectId(tokenData._id);
		match["userType"] = config.CONSTANT.ACCOUNT_LEVEL.USER;
		match["status"] = config.CONSTANT.STATUS.ACTIVE;
		aggPipe.push({ $match: match });

		aggPipe.push({$sort: { created: -1 } });

		return await this.paginateWithNextHit("notifications", aggPipe, params.limit, params.pageNo);
	}

	/**
	 * @function unreadUserNotificationCount
	 */
	async unreadUserNotificationCount(userId: string) {
		let query: any = {};
		query.receiverId = new mongoose.Types.ObjectId(userId);
		query.userType = config.CONSTANT.ACCOUNT_LEVEL.USER;
		query.isRead = false;
		query.status = config.CONSTANT.STATUS.ACTIVE;

		return await this.countDocuments("notifications", query);
	}

	/**
	 * @function unreadUserNotificationCount
	 */
	async unreadAdminNotificationCount() {
		let query: any = {};
		query.userType = config.CONSTANT.ACCOUNT_LEVEL.ADMIN;
		query.isRead = false;
		query.status = config.CONSTANT.STATUS.ACTIVE;

		return await this.countDocuments("notifications", query);
	}

	/**
	 * @function readUserNotification
	 */
	async readUserNotification(params: NotificationRequest.ReadNotification, tokenData: TokenData) {
		const query: any = {};
		const update: any = {};
		query._id = new mongoose.Types.ObjectId(params.notificationId);
		update.isRead = params.isRead;

		return await this.updateOne("notifications", query, update, {});
	}

	/**
	 * @function deleteUserNotification
	 */
	async deleteUserNotification(params: NotificationRequest.ReadNotification, tokenData: TokenData) {
		const query: any = {};
		const update: any = {};
		query._id = new mongoose.Types.ObjectId(params.notificationId);
		update.status = config.CONSTANT.STATUS.DELETED;

		return await this.updateOne("notifications", query, update, {});
	}

	/**
	 * @function deleteUserAllNotification
	 */
	async deleteUserAllNotification(params: NotificationRequest.ReadNotification, tokenData: TokenData) {
		const query: any = {};
		const update: any = {};
		query.receiverId = tokenData._id;
		query.status = config.CONSTANT.STATUS.ACTIVE;

		update.status = config.CONSTANT.STATUS.DELETED;

		return await this.updateMany("notifications", query, update, {});
	}

	// End user notification

	/**
	 * @function hawkerNotificationList
	 */
	async hawkerNotificationList(params: ListingRequest, tokenData: TokenData) {
		let aggPipe = [];
		let match = {};
		match["receiverId"] = new mongoose.Types.ObjectId(tokenData._id);
		match["userType"] = config.CONSTANT.ACCOUNT_LEVEL.USER;
		match["status"] = config.CONSTANT.STATUS.ACTIVE;
		aggPipe.push({ $match: match });

		aggPipe.push({$sort: { created: -1 } });

		return await this.paginateWithNextHit("notifications", aggPipe, params.limit, params.pageNo);
	}

	/**
	 * @function hawkerNotificationList
	 */
	async unreadHawkerNotificationCount(userId: string) {
		let query: any = {};
		query.receiverId = new mongoose.Types.ObjectId(userId);
		query.userType = config.CONSTANT.ACCOUNT_LEVEL.USER;
		query.isRead = false;
		query.status = config.CONSTANT.STATUS.ACTIVE;

		return await this.countDocuments("notifications", query);
	}

	/**
	 * @function readHawkerNotification
	 */
	async readHawkerNotification(params: NotificationRequest.ReadNotification, tokenData: TokenData) {
		const query: any = {};
		const update: any = {};
		query._id = new mongoose.Types.ObjectId(params.notificationId);
		update.isRead = params.isRead;

		return await this.updateOne("notifications", query, update, {});
	}

	/**
	 * @function deleteHawkerNotification
	 */
	async deleteHawkerNotification(params: NotificationRequest.ReadNotification, tokenData: TokenData) {
		const query: any = {};
		const update: any = {};
		query._id = new mongoose.Types.ObjectId(params.notificationId);
		update.status = config.CONSTANT.STATUS.DELETED;

		return await this.updateOne("notifications", query, update, {});
	}

	/**
	 * @function deleteHawkerNotification
	 */
	async deleteHawkerAllNotification(params: NotificationRequest.ReadNotification, tokenData: TokenData) {
		const query: any = {};
		const update: any = {};
		query.receiverId = tokenData._id;
		query.status = config.CONSTANT.STATUS.ACTIVE;

		update.status = config.CONSTANT.STATUS.DELETED;

		return await this.updateMany("notifications", query, update, {});
	}
}

export const notificationDao = new NotificationDao();