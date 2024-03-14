"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendRichPush = exports.sendPushNotification = exports.sendPush = void 0;
const FCM = require("fcm-node");
const config = require("../../config");
const fcmServerKey = config.SERVER.FCM_SERVER_KEY; // put your server key here
const fcm = new FCM(fcmServerKey);
let sendPush = async function (deviceId, deviceType, payload) {
    console.log("======================>", deviceId);
    console.log("======================>", deviceType);
    console.log("========== Getting Push Payload ============>", payload);
    let message = {};
    if (deviceType === config.CONSTANT.DEVICE_TYPE.ANDROID) {
        message = {
            "to": deviceId,
            "data": payload.data,
            "notification": payload.notification
        };
    }
    if (deviceType === config.CONSTANT.DEVICE_TYPE.IOS) {
        console.log("IOS Push Notification", payload.data, payload.notification);
        message = {
            "to": deviceId,
            "data": payload.data,
            "notification": payload.notification
        };
    }
    if (deviceType === config.CONSTANT.DEVICE_TYPE.WEB) {
        message = {
            "to": deviceId,
            "data": payload,
        };
    }
    return new Promise(async (resolve, reject) => {
        try {
            fcm.send(message, function (error, response) {
                console.log(error, response);
                if (error) {
                    console.log(error);
                    console.log("*******************FCM SEND PUSH NOTIFICATION ERROR*******************", error, response);
                    // reject(error);
                }
                else {
                    resolve(response);
                }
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
            fcm.send(message, function (error, response) {
                console.log(error, response);
                if (error) {
                    console.log(error);
                    // reject(error);
                }
                else {
                    resolve(response);
                }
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
            "to": deviceId,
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
            "to": deviceId,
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
            "to": deviceId,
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
            fcm.send(message, function (error, response) {
                console.log(error, response);
                if (error) {
                    console.log(error);
                    // reject(error);
                }
                else {
                    resolve(response);
                }
            });
        }
        catch (error) {
            reject(error);
        }
    });
};
exports.sendRichPush = sendRichPush;
//# sourceMappingURL=fcm.js.map