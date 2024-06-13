"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendRichPush = exports.sendPushNotification = exports.sendPush = void 0;
const config = require("../../config");
// const fcmServerKey = config.SERVER.FCM_SERVER_KEY; // put your server key here
// const fcm = new FCM(fcmServerKey);
const admin = require('firebase-admin');
const serviceAccount = require('../../../unigiig-firestore-config.json');
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: 'https://unigiig-39d93.firebaseio.com'
});
let sendPush = async function (deviceId, deviceType, payload) {
    //console.log("======================>", deviceId);
    //console.log("======================>", deviceType);
    console.log("========== Getting Push Payload ============>", payload);
    let message = {};
    if (deviceType === config.CONSTANT.DEVICE_TYPE.ANDROID) {
        message = {
            "token": deviceId,
            "data": payload.data,
            // "notification": payload.notification
        };
    }
    if (deviceType === config.CONSTANT.DEVICE_TYPE.IOS) {
        //console.log("IOS Push Notification", payload.data, payload.notification);
        message = {
            "token": deviceId,
            "data": payload.data,
            // "notification": payload.notification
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
            message.data = message.data.data;
            delete message.data.otherData.created;
            delete message.data.otherData.body;
            // message.data.otherData.userId = message.data.otherData.userId.toString();
            // message.data.otherData.receiverId = message.data.otherData.receiverId.toString();
            console.log("Other Data", message.data);
            message.data = Object.assign(Object.assign(Object.assign({}, message.data), message.data.otherData), { receiverId: message.data.body.receiverId.length > 0 ? message.data.body.receiverId[0].toString() : "NA", senderId: message.data.body.senderId ? message.data.body.senderId.toString() : "NA", gigId: message.data.body.gigId ? message.data.body.gigId.toString() : "NA", userId: message.data.otherData.userId ? message.data.otherData.userId.toString() : "NA" });
            // message.data.body = message.data.body;
            delete message.data.otherData;
            delete message.data.body;
            delete message.notification.sound;
            delete message.notification.priority;
            message.android = {
                ttl: 7200 * 1000,
                priority: 'high',
                notification: {
                    icon: 'stock_ticker_update',
                    color: '#f45342'
                }
            };
            message.apns = {
                headers: {
                    'apns-priority': '10'
                },
                payload: {
                    aps: {
                        alert: {
                            // title: message.notification.title,
                            // body: message.notification.body
                            title: payload.notification.title,
                            body: payload.notification.body
                        },
                        badge: 1,
                        sound: 'default'
                    }
                }
            };
            console.log("Messaging", message);
            admin.messaging().send(message).then((response) => {
                // Response is a message ID string.
                console.log('Successfully sent message:', response);
                resolve(response);
            })
                .catch((error) => {
                console.log('Error sending message:', error);
                //reject(error);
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
                // Response is a message ID string.
                console.log('Successfully sent message:', response);
                resolve(response);
            })
                .catch((error) => {
                console.log('Error sending message:', error);
                //reject(error);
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
                "mutable-content": "1"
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
                "mutable-content": "1"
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
                "mutable-content": "1"
            }
        };
    }
    return new Promise(async (resolve, reject) => {
        try {
            admin.messaging().send(message).then((response) => {
                // Response is a message ID string.
                console.log('Successfully sent message:', response);
                resolve(response);
            })
                .catch((error) => {
                console.log('Error sending message:', error);
                //reject(error);
            });
        }
        catch (error) {
            reject(error);
        }
    });
};
exports.sendRichPush = sendRichPush;
//# sourceMappingURL=fcm.js.map