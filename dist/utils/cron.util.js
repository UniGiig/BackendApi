"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendReminderPushNotification = void 0;
const push = require("../utils/notificationManager");
const constant_1 = require("../config/constant");
const gigDao_1 = require("../modules/v1/gig/gigDao");
const sendReminderPushNotification = async (params) => {
    console.log("Sending Reminders");
    const now = new Date();
    // Start time: 1 hour from now
    const startTime = new Date(now.getTime() + 60 * 60 * 1000);
    // End time: 1 hour and 5 minutes from now
    const endTime = new Date(now.getTime() + 65 * 60 * 1000);
    const scheduledGigs = await gigDao_1.gigDao.getOnlyScheduledGigsClientAndApplicant();
    scheduledGigs.forEach(gig => {
        // Check if the dateToCheck is within the period
        if (gig.gigStartDate >= startTime && gig.gigStartDate <= endTime) {
            const reminderNotification = {
                senderId: gig.clientId.toString(),
                receiverId: gig.studentId.toString(),
                title: "You have a gig scheduled in an hour!",
                message: `Be sure to reach early`,
                type: constant_1.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                userType: constant_1.CONSTANT.ACCOUNT_LEVEL.USER,
                notificationType: constant_1.CONSTANT.NOTIFICATIONS.GIG_REMINDER,
                otherData: Object.assign({ gigId: gig.gigId.toString() })
            };
            push.sendUserRequestPush(reminderNotification);
        }
    });
};
exports.sendReminderPushNotification = sendReminderPushNotification;
//# sourceMappingURL=cron.util.js.map