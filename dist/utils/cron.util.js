"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendReminderPushNotification = void 0;
const appUtils_1 = require("./appUtils");
const push = require("../utils/notificationManager");
const cron_1 = require("../lib/cron");
const sendReminderPushNotification = (params) => {
    const { reminderDatetime, reminderNotification, reminderTitle, reminderType } = params;
    const reminderTask = () => push.sendUserRequestPush(reminderNotification);
    const adjustedDateTime = (0, appUtils_1.adjustDateTime)(reminderDatetime, reminderType);
    const reminderCronFormat = (0, appUtils_1.dateToCron)(adjustedDateTime);
    cron_1.cronUtils.scheduleTask({
        key: `${reminderNotification.senderId}-${reminderNotification.receiverId}-${reminderType}`,
        date: reminderCronFormat,
        title: reminderTitle,
    }, reminderTask);
};
exports.sendReminderPushNotification = sendReminderPushNotification;
//# sourceMappingURL=cron.util.js.map