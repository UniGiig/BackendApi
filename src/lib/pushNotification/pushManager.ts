"use strict";

// import * as apns from '@lib/pushNotification/apns';
import * as config from "../../config";
import * as fcm from "./fcm";

export let pushNotification = async function (data) {
	return new Promise(async (resolve, reject) => {
		try {
			const promiseResult = [];
			for (let i = 0; i < data.data.length; i++) {
				promiseResult.push(fcm.sendPush(data.data[i].deviceToken, data.deviceType, data.payload));
			}
			resolve(Promise.all(promiseResult));
		} catch (error) {
			console.log("push notification error =>", error);
			reject(error);
		}
	});
};

export let richPushNotification = async function (data, noticiationData, pushData: any) {
	return new Promise(async (resolve, reject) => {
		try {
			const promiseResult = [];
			for (let i = 0; i < data.data.length; i++) {
				promiseResult.push(fcm.sendRichPush(data.data[i].deviceToken, data.deviceType, data.payload, noticiationData , pushData));
			}
			resolve(Promise.all(promiseResult));
		} catch (error) {
			reject(error);
		}
	});
};
