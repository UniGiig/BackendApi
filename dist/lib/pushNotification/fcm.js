"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendRichPush = exports.sendPushNotification = exports.sendPush = void 0;
const config = require("../../config");
// const fcmServerKey = config.SERVER.FCM_SERVER_KEY; // put your server key here
// const fcm = new FCM(fcmServerKey);
const FirestoreManager_1 = require("../FirestoreManager");
const admin = FirestoreManager_1.firestoreDb.fcm();
let sendPush = async function (deviceId, deviceType, payload) {
    console.log("======================>", deviceId);
    console.log("======================>", deviceType);
    console.log("========== Getting Push Payload ============>", payload);
    let message = {};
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
        }
        catch (error) {
            console.log("fcm =>", error);
            reject(error);
        }
    });
};
exports.sendPush = sendPush;
const sendPushNotification = (message) => {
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
        }
        catch (error) {
            reject(error);
        }
    });
};
exports.sendPushNotification = sendPushNotification;
let sendRichPush = async function (deviceId, deviceType, payload, noticiationData, pushData) {
    console.log("======================>", deviceId);
    console.log("======================>", deviceType);
    console.log("======================>", payload);
    let message = {};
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
        }
        catch (error) {
            reject(error);
        }
    });
};
exports.sendRichPush = sendRichPush;
//# sourceMappingURL=fcm.js.map