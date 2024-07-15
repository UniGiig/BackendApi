"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendOneToOneRichNotification = exports.sendUserRequestPush = exports.sendOneToOneNotification = void 0;
const appUtils = require("../utils");
const config = require("../config");
const base_1 = require("../modules/v1/base");
const NotificationDao_1 = require("../modules/v1/notification/NotificationDao");
const pushManager = require("../lib/pushNotification/pushManager");
let baseDao = new base_1.BaseDao();
let sendOneToOneNotification = async function (params, tokenData) {
    let populateQuery = [
        { path: "userId", model: config.CONSTANT.DB_MODEL_REF.USERS, match: { status: config.CONSTANT.STATUS.ACTIVE }, select: "_id" }
    ];
    let step1 = await baseDao.find("login_histories", { "userId": { "$in": [params.userId] }, "isLogin": true }, { userId: 1, platform: 1, deviceToken: 1 }, {}, {}, {}, populateQuery);
    step1 = step1.filter((data) => data.userId !== null);
    if (step1.length) {
        let noticiationData = {
            "senderId": tokenData.userId,
            "receiverId": [params.userId],
            "title": params.title,
            "message": params.message,
            "type": params.type
        };
        let step2 = NotificationDao_1.notificationDao.addNotification(noticiationData);
        // save data to notification history
        let androidUsers = [], iosUsers = [], webUsers = [];
        for (let i = 0; i < step1.length; i++) {
            // separate user data to android user and ios user
            if (step1[i].platform === config.CONSTANT.DEVICE_TYPE.ANDROID) {
                androidUsers.push({ "userId": step1[i].userId._id, "deviceToken": step1[i].deviceToken });
            }
            if (step1[i].platform === config.CONSTANT.DEVICE_TYPE.IOS) {
                iosUsers.push({ "userId": step1[i].userId._id, "deviceToken": step1[i].deviceToken });
            }
            if (step1[i].platform === config.CONSTANT.DEVICE_TYPE.WEB) {
                webUsers.push({ "userId": step1[i].userId._id, "deviceToken": step1[i].deviceToken });
            }
        }
        // create android and ios payload
        let androidPayload, iosPayload, webPayload;
        if (androidUsers.length) {
            androidPayload = appUtils.createAndroidPushPayload(params);
        }
        if (iosUsers.length) {
            iosPayload = appUtils.createIOSPushPayload(params);
        }
        // save android chunk data
        androidUsers.forEach(async (data) => {
            let chunkNoticiationPayload = {
                "data": [data],
                "payload": androidPayload,
                "deviceType": config.CONSTANT.DEVICE_TYPE.ANDROID
            };
            let step3 = await pushManager.pushNotification(chunkNoticiationPayload);
        });
        // save ios chunk data
        iosUsers.forEach(async (data) => {
            let chunkNoticiationPayload = {
                "data": [data],
                "payload": iosPayload,
                "deviceType": config.CONSTANT.DEVICE_TYPE.IOS
            };
            let step4 = await pushManager.pushNotification(chunkNoticiationPayload);
        });
    }
    return;
};
exports.sendOneToOneNotification = sendOneToOneNotification;
const sendUserRequestPush = async (params) => {
    var _a, _b, _c;
    if (params.userIds) {
        delete params.userIds;
    }
    // console.log("*******|||||||||| User Push Notification ||||||||||**********", params);
    let populateQuery = [
        { path: "userId", model: config.CONSTANT.DB_MODEL_REF.USERS, match: { status: config.CONSTANT.STATUS.ACTIVE }, select: "_id , isPushNotification" }
    ];
    let step1 = await baseDao.find("login_histories", { "userId": { "$in": [params.receiverId.toString()] }, "isLogin": true }, { userId: 1, platform: 1, deviceToken: 1 }, {}, {}, {}, populateQuery);
    step1 = step1.filter((data) => data.userId !== null);
    // console.log("User Push NOtification", step1);
    if (step1.length) {
        let noticiationData = {
            "senderId": params.senderId,
            "receiverId": [params.receiverId.toString()],
            "title": params.title,
            "message": params.message,
            "type": config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
            "userType": config.CONSTANT.ACCOUNT_LEVEL.USER,
            "otherData": params,
            "notificationType": params.notificationType,
            "gigId": ((_a = params.otherData) === null || _a === void 0 ? void 0 : _a.gigId) || "",
            "isClient": ((_b = params.otherData) === null || _b === void 0 ? void 0 : _b.isClient) || "",
            "theadId": ((_c = params.otherData) === null || _c === void 0 ? void 0 : _c.theadId) || ""
        };
        // let step2 = await notificationDao.addNotification(noticiationData);
        if (noticiationData.otherData) {
            delete noticiationData.otherData;
        }
        // console.log("................" , noticiationData);
        console.log("...........step1 Notification Push ......", step1[0], step1);
        if (step1[0].userId._id && step1[0].userId.isPushNotification) {
            params.body = noticiationData;
            params.otherData = params;
            if (params.otherData.l) {
                delete params.otherData.l;
            }
            let payload = {};
            if (step1[0].platform === config.CONSTANT.DEVICE_TYPE.ANDROID) {
                payload = await appUtils.createAndroidPushPayload(params);
            }
            else {
                payload = await appUtils.createIOSPushPayload(params);
            }
            console.log("**************** Formated device payload ****************", payload, step1);
            let chunkNoticiationPayload = {
                "data": [{ "userId": step1[0].userId._id, "deviceToken": step1[0].deviceToken }],
                "payload": payload,
                "deviceType": step1[0].platform
            };
            let step3 = await pushManager.pushNotification(chunkNoticiationPayload);
            console.log("step 3 =>", step3);
        }
    }
};
exports.sendUserRequestPush = sendUserRequestPush;
let sendOneToOneRichNotification = async function (params) {
    let populateQuery = [
        { path: "userId", model: config.CONSTANT.DB_MODEL_REF.USERS, match: { status: config.CONSTANT.STATUS.ACTIVE }, select: "_id" }
    ];
    let step1 = await baseDao.find("login_histories", { "userId": { "$in": [params.userId] }, "isLogin": true }, { userId: 1, platform: 1, deviceToken: 1 }, {}, {}, {}, populateQuery);
    step1 = step1.filter((data) => data.userId !== null);
    if (step1.length) {
        let noticiationData = {
            "senderId": params.userId,
            "receiverId": [params.userId],
            "title": params.title,
            "serviceId": params.requestId,
            "message": params.message,
            "type": config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
            "userType": config.CONSTANT.ACCOUNT_LEVEL.USER,
            "notificationType": params.notificationType,
            "otherData": params
        };
        let step2 = await NotificationDao_1.notificationDao.addNotification(noticiationData);
        // save data to notification history
        let androidUsers = [], iosUsers = [], webUsers = [];
        for (let i = 0; i < step1.length; i++) {
            // separate user data to android user and ios user
            if (step1[i].platform === config.CONSTANT.DEVICE_TYPE.ANDROID) {
                androidUsers.push({ "userId": step1[i].userId._id, "deviceToken": step1[i].deviceToken });
            }
            if (step1[i].platform === config.CONSTANT.DEVICE_TYPE.IOS) {
                iosUsers.push({ "userId": step1[i].userId._id, "deviceToken": step1[i].deviceToken });
            }
            if (step1[i].platform === config.CONSTANT.DEVICE_TYPE.WEB) {
                webUsers.push({ "userId": step1[i].userId._id, "deviceToken": step1[i].deviceToken });
            }
        }
        // create android and ios payload
        let androidPayload, iosPayload, webPayload;
        if (androidUsers.length) {
            androidPayload = appUtils.createAndroidPushPayload(params);
        }
        if (iosUsers.length) {
            iosPayload = appUtils.createIOSPushPayload(params);
        }
        // save android chunk data
        androidUsers.forEach(async (data) => {
            let chunkNoticiationPayload = {
                "data": [data],
                "payload": androidPayload,
                "deviceType": config.CONSTANT.DEVICE_TYPE.ANDROID
            };
            await pushManager.richPushNotification(chunkNoticiationPayload, noticiationData, step2);
        });
        // save ios chunk data
        iosUsers.forEach(async (data) => {
            let chunkNoticiationPayload = {
                "data": [data],
                "payload": iosPayload,
                "deviceType": config.CONSTANT.DEVICE_TYPE.IOS
            };
            await pushManager.richPushNotification(chunkNoticiationPayload, noticiationData, step2);
        });
        // save web chunk data
        webUsers.forEach(async (data) => {
            let chunkNoticiationPayload = {
                "data": data,
                "payload": webPayload,
                "deviceType": config.CONSTANT.DEVICE_TYPE.WEB
            };
            await pushManager.richPushNotification(chunkNoticiationPayload, noticiationData, step2);
        });
    }
    return;
};
exports.sendOneToOneRichNotification = sendOneToOneRichNotification;
//# sourceMappingURL=notificationManager.js.map