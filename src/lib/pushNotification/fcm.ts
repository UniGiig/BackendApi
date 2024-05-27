"use strict";


import * as config from "../../config";
// const fcmServerKey = config.SERVER.FCM_SERVER_KEY; // put your server key here
// const fcm = new FCM(fcmServerKey);
import { firestoreDb } from "../FirestoreManager"; 

const admin = firestoreDb.fcm();

export let sendPush = async function (deviceId, deviceType, payload) {
	console.log("======================>", deviceId);
	console.log("======================>", deviceType);
	console.log("========== Getting Push Payload ============>", payload );
	let message: any = {};
	if (deviceType === config.CONSTANT.DEVICE_TYPE.ANDROID) {
		message = {
			"token": deviceId,
			"data": payload.data,
			"notification": payload.notification
		};
	}
	if (deviceType === config.CONSTANT.DEVICE_TYPE.IOS) {
		console.log("IOS Push Notification", payload.data, payload.notification);
		message = {
			"token": deviceId,
			"data": payload.data,
			"notification": payload.notification
		};
	}
	if (deviceType === config.CONSTANT.DEVICE_TYPE.WEB) {

		message = {
			"token": deviceId,
			"data": payload,
		};
	}
	return new Promise(async (resolve, reject) => {
		try {
			admin.messaging().send(message).then((response) => {
				resolve(response);
				// Response is a message ID string.
				console.log('Successfully sent message:', response);
			  })
			  .catch((error) => {
				reject(error);
				console.log('Error sending message:', error);
			  });
		} catch (error) {
			console.log("fcm =>", error);
			reject(error);
		}
	});
};

export const sendPushNotification = (message) => {
	return new Promise(async (resolve, reject) => {
		try {
			admin.messaging().send(message).then((response) => {
				resolve(response);
				// Response is a message ID string.
				console.log('Successfully sent message:', response);
			  })
			  .catch((error) => {
				reject(error);
				console.log('Error sending message:', error);
			  });
		} catch (error) {
			reject(error);
		}
	});
};

export let sendRichPush = async function (deviceId, deviceType, payload, noticiationData, pushData: any) {
	console.log("======================>", deviceId);
	console.log("======================>", deviceType);
	console.log("======================>", payload);
	let message: any = {};
	if (deviceType === config.CONSTANT.DEVICE_TYPE.ANDROID) {
		payload.data.type = 2;
		message = {
			"token": deviceId,
			"data": payload.data,
			"notification": payload.notification,
			"aps": {
				"category": "content_added_notification",
				"alert": {
					"title": noticiationData.title,
					"body": noticiationData.message
				},
				"mutable-content": 1
			}
		};
	}
	if (deviceType === config.CONSTANT.DEVICE_TYPE.IOS) {
		message = {
			"token": deviceId,
			"data": { data: pushData, type: noticiationData.notificationType },
			"notification": payload.notification,
			"aps": {
				"category": "content_added_notification",
				"alert": {
					"title": noticiationData.title,
					"body": noticiationData.message
				},
				"mutable-content": 1
			}
		};
	}

	if (deviceType === config.CONSTANT.DEVICE_TYPE.WEB) {

		message = {
			"token": deviceId,
			"data": { data: payload.data.data, type: noticiationData.notificationType },
			"notification": payload.notification,
			"aps": {
				"category": "content_added_notification",
				"alert": {
					"title": noticiationData.title,
					"body": noticiationData.message
				},
				"mutable-content": 1
			}
		};
	}
	return new Promise(async (resolve, reject) => {
		try {
			admin.messaging().send(message).then((response) => {
				resolve(response);
				// Response is a message ID string.
				console.log('Successfully sent message:', response);
			  })
			  .catch((error) => {
				reject(error);
				console.log('Error sending message:', error);
			  });
		} catch (error) {
			reject(error);
		}
	});
};
