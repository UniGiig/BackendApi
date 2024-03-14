"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.richPushNotification = exports.pushNotification = void 0;
const fcm = require("./fcm");
let pushNotification = async function (data) {
    return new Promise(async (resolve, reject) => {
        try {
            const promiseResult = [];
            for (let i = 0; i < data.data.length; i++) {
                promiseResult.push(fcm.sendPush(data.data[i].deviceToken, data.deviceType, data.payload));
            }
            resolve(Promise.all(promiseResult));
        }
        catch (error) {
            console.log("push notification error =>", error);
            reject(error);
        }
    });
};
exports.pushNotification = pushNotification;
let richPushNotification = async function (data, noticiationData, pushData) {
    return new Promise(async (resolve, reject) => {
        try {
            const promiseResult = [];
            for (let i = 0; i < data.data.length; i++) {
                promiseResult.push(fcm.sendRichPush(data.data[i].deviceToken, data.deviceType, data.payload, noticiationData, pushData));
            }
            resolve(Promise.all(promiseResult));
        }
        catch (error) {
            reject(error);
        }
    });
};
exports.richPushNotification = richPushNotification;
//# sourceMappingURL=pushManager.js.map