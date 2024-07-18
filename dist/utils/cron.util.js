"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendReminderToClientForGigCompletion = exports.sendReminderToClientForHiring = exports.sendReminderForScheduledGig = void 0;
const push = require("../utils/notificationManager");
const constant_1 = require("../config/constant");
const gigDao_1 = require("../modules/v1/gig/gigDao");
const sendReminderForScheduledGig = async (reminderType) => {
    // console.log("Sending Reminders", reminderType)
    const now = new Date();
    let startTime, endTime;
    let title;
    if (reminderType == constant_1.CONSTANT.REMINDER_TYPE.ONE_HOUR_BEFORE) {
        title = "You have a gig scheduled in an hour!";
        startTime = new Date(now.getTime() + 60 * 60 * 1000);
    }
    else if (reminderType == constant_1.CONSTANT.REMINDER_TYPE.THREE_HOURS_BEFORE) {
        title = "You have a gig scheduled in 3 hours!";
        startTime = new Date(now.getTime() + 3 * 60 * 60 * 1000);
    }
    else if (reminderType == constant_1.CONSTANT.REMINDER_TYPE.SIX_HOURS_BEFORE) {
        title = "You have a gig scheduled in 6 hours!";
        startTime = new Date(now.getTime() + 6 * 60 * 60 * 1000);
    }
    else if (reminderType == constant_1.CONSTANT.REMINDER_TYPE.TWELVE_HOURS_BEFORE) {
        title = "You have a gig scheduled in 12 hours!";
        startTime = new Date(now.getTime() + 12 * 60 * 60 * 1000);
    }
    else if (reminderType == constant_1.CONSTANT.REMINDER_TYPE.ONE_DAY_BEFORE) {
        title = "You have a gig scheduled tomorrow!";
        startTime = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    }
    else if (reminderType == constant_1.CONSTANT.REMINDER_TYPE.THREE_DAYS_BEFORE) {
        title = "You have a gig scheduled in 3 days!";
        startTime = new Date(now.getTime() + 72 * 60 * 60 * 1000);
    }
    else if (reminderType == constant_1.CONSTANT.REMINDER_TYPE.ONE_WEEK_BEFORE) {
        title = "You have a gig scheduled in a week!";
        startTime = new Date(now.getTime() + 168 * 60 * 60 * 1000);
    }
    endTime = new Date(startTime.getTime() + 5 * 60 * 1000);
    const scheduledGigs = await gigDao_1.gigDao.getAllScheduledGigsClientAndApplicant();
    scheduledGigs.forEach(gig => {
        // Check if the dateToCheck is within the period
        if (gig.gigStartDate >= startTime && gig.gigStartDate <= endTime) {
            // console.log("Start time", startTime)
            // console.log("end time", endTime)
            // console.log("gig start",gig.gigStartDate )
            const reminderNotification = {
                senderId: gig.clientId.toString(),
                receiverId: gig.studentId.toString(),
                title: title,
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
exports.sendReminderForScheduledGig = sendReminderForScheduledGig;
const sendReminderToClientForHiring = async () => {
    const activeGigs = await gigDao_1.gigDao.getLatestApplicantForAllUnscheduledGig();
    // console.log("Latest Applicant", activeGigs)
    const now = new Date();
    const startTime = new Date(now.getTime() - 72 * 60 * 60 * 1000);
    const endTime = new Date(startTime.getTime() + 5 * 60 * 1000);
    activeGigs.forEach(gig => {
        const latestApplicantDate = gig.latestApplicant.createdAt;
        // console.log("Start time", startTime)
        // console.log("end time", endTime)
        // console.log("gig start",latestApplicantDate )
        if (latestApplicantDate >= startTime && latestApplicantDate <= endTime) {
            const reminderNotification = {
                senderId: gig.latestApplicant.userId.toString(),
                receiverId: gig.clientId.toString(),
                title: "You have a few applicants for your gig!",
                message: `Be sure to reach out to them!`,
                type: constant_1.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                userType: constant_1.CONSTANT.ACCOUNT_LEVEL.USER,
                notificationType: constant_1.CONSTANT.NOTIFICATIONS.GIG_REMINDER,
                otherData: Object.assign({ gigId: gig.gigId.toString() })
            };
            push.sendUserRequestPush(reminderNotification);
        }
    });
};
exports.sendReminderToClientForHiring = sendReminderToClientForHiring;
const sendReminderToClientForGigCompletion = async () => {
    let startTime, endTime;
    // Send reminders for time bounded scheduled gigs
    let aggPipeline = [{
            $match: {
                isDateTimeFlexible: false,
                status: constant_1.CONSTANT.GIG_STATUS.SCHEDULED
            }
        }];
    aggPipeline.push({
        $lookup: {
            from: "studentgigs",
            localField: "_id",
            foreignField: "gigId",
            as: "hiredApplicant",
            pipeline: [
                { $match: { $expr: { $eq: ["$status", constant_1.CONSTANT.GIG_STATUS.SCHEDULED] } } },
                { $sort: { createdAt: -1 } },
                { $limit: 1 }
            ]
        }
    });
    aggPipeline.push({
        $unwind: "$hiredApplicant"
    });
    aggPipeline.push({
        $project: {
            _id: 0,
            gigId: "$_id",
            title: 1,
            gigStartDate: "$dateTime",
            clientId: "$userId",
            hiredApplicant: 1
        }
    });
    const boundedGigs = await gigDao_1.gigDao.aggregate("gigs", aggPipeline, {});
    // console.log("Bounded gigs", boundedGigs)
    const now = new Date();
    startTime = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    endTime = new Date(startTime.getTime() + 5 * 60 * 1000);
    boundedGigs.forEach(gig => {
        // console.log("Start time", startTime)
        // console.log("end time", endTime)
        // console.log("gig start",gig.dateTime )
        if (gig.dateTime >= startTime && gig.dateTime <= endTime) {
            const reminderNotification = {
                senderId: gig.hiredApplicant.userId.toString(),
                receiverId: gig.clientId.toString(),
                title: `${gig.title}`,
                message: `Be sure to mark the gig complete and rate the student!`,
                type: constant_1.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                userType: constant_1.CONSTANT.ACCOUNT_LEVEL.USER,
                notificationType: constant_1.CONSTANT.NOTIFICATIONS.GIG_REMINDER,
                otherData: Object.assign({ gigId: gig.gigId.toString() })
            };
            push.sendUserRequestPush(reminderNotification);
        }
    });
    // Send reminders for time unbounded scheduled gigs
    aggPipeline = [{
            $match: {
                isDateTimeFlexible: true,
                status: constant_1.CONSTANT.GIG_STATUS.SCHEDULED
            }
        }];
    aggPipeline.push({
        $lookup: {
            from: "studentgigs",
            localField: "_id",
            foreignField: "gigId",
            as: "hiredApplicant",
            pipeline: [
                { $match: { $expr: { $eq: ["$status", constant_1.CONSTANT.GIG_STATUS.SCHEDULED] } } },
                { $sort: { createdAt: -1 } },
                { $limit: 1 }
            ]
        }
    });
    aggPipeline.push({
        $unwind: "$hiredApplicant"
    });
    aggPipeline.push({
        $project: {
            _id: 0,
            gigId: "$_id",
            title: 1,
            clientId: "$userId",
            hiredApplicant: 1
        }
    });
    const unboundedGigs = await gigDao_1.gigDao.aggregate("gigs", aggPipeline, {});
    // console.log("unbounded Gigs", unboundedGigs)
    startTime = new Date(now.getTime() - 336 * 60 * 60 * 1000);
    endTime = new Date(startTime.getTime() + 5 * 60 * 1000);
    unboundedGigs.forEach(gig => {
        const gigStartTime = gig.hiredApplicant.updatedAt;
        // console.log("Start time", startTime)
        // console.log("end time", endTime)
        // console.log("gig start",gigStartTime )
        if (gigStartTime >= startTime && gigStartTime <= endTime) {
            const reminderNotification = {
                senderId: gig.hiredApplicant.userId.toString(),
                receiverId: gig.clientId.toString(),
                title: `${gig.title}`,
                message: `Be sure to mark the gig complete and rate the student!`,
                type: constant_1.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                userType: constant_1.CONSTANT.ACCOUNT_LEVEL.USER,
                notificationType: constant_1.CONSTANT.NOTIFICATIONS.GIG_REMINDER,
                otherData: Object.assign({ gigId: gig.gigId.toString() })
            };
            push.sendUserRequestPush(reminderNotification);
        }
    });
};
exports.sendReminderToClientForGigCompletion = sendReminderToClientForGigCompletion;
//# sourceMappingURL=cron.util.js.map