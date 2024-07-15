"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cronUtils = exports.CronUtils = void 0;
const cron = require("node-cron");
const cron_util_1 = require("../utils/cron.util");
const config = require("../config");
const base_1 = require("../modules/v1/base");
const baseUrl = config.SERVER.APP_URL + config.SERVER.API_BASE_URL;
let task1;
class CronUtils extends base_1.BaseDao {
    constructor() {
        super();
        this.init = async () => {
            this.startTask();
        };
        this.startTask = async () => {
            console.log("******  task started ****");
            task1 = cron.schedule("*/5 * * * *", async () => {
                console.log("Task started at every 5 min for expiring gigs. But ignored and commented as per request by Abhilasha");
                // await gigController.cancelGigCron();
                (0, cron_util_1.sendReminderForScheduledGig)(config.CONSTANT.REMINDER_TYPE.ONE_HOUR_BEFORE);
                (0, cron_util_1.sendReminderForScheduledGig)(config.CONSTANT.REMINDER_TYPE.ONE_DAY_BEFORE);
                (0, cron_util_1.sendReminderForScheduledGig)(config.CONSTANT.REMINDER_TYPE.THREE_DAYS_BEFORE);
                (0, cron_util_1.sendReminderForScheduledGig)(config.CONSTANT.REMINDER_TYPE.ONE_WEEK_BEFORE);
                (0, cron_util_1.sendReminderToClientForHiring)();
                (0, cron_util_1.sendReminderToClientForGigCompletion)();
            }, { scheduled: false });
            task1.start();
        };
    }
}
exports.CronUtils = CronUtils;
exports.cronUtils = new CronUtils();
//# sourceMappingURL=cron.js.map