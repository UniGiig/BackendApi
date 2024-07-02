const cron = require("node-cron");
import { sendReminderForScheduledGig, sendReminderToClientForGigCompletion, sendReminderToClientForHiring } from "../utils/cron.util";
import * as config from "../config";
import { BaseDao } from "../modules/v1/base";

const baseUrl = config.SERVER.APP_URL + config.SERVER.API_BASE_URL;
let task1;

export class CronUtils extends BaseDao {


	constructor() {
		super();
	}

	init = async () => {
		this.startTask();
	}

	startTask = async () => {
		console.log("******  task started ****");
		task1 = cron.schedule("*/5 * * * *", async () => {
			console.log("Task started at every 5 min for expiring gigs. But ignored and commented as per request by Abhilasha");
            // await gigController.cancelGigCron();
			sendReminderForScheduledGig(config.CONSTANT.REMINDER_TYPE.ONE_HOUR_BEFORE)
			sendReminderForScheduledGig(config.CONSTANT.REMINDER_TYPE.ONE_DAY_BEFORE)
			sendReminderForScheduledGig(config.CONSTANT.REMINDER_TYPE.THREE_DAYS_BEFORE)
			sendReminderForScheduledGig(config.CONSTANT.REMINDER_TYPE.ONE_WEEK_BEFORE)
			sendReminderToClientForHiring()
			sendReminderToClientForGigCompletion()

		}, { scheduled: false });
		task1.start();
	}



}

export const cronUtils = new CronUtils();