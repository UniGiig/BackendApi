const cron = require("node-cron");
const request = require("request");
import * as config from "../config";
import { BaseDao } from "../modules/v1/base";
import { notificationDao } from "../modules/v1/notification";
import { gigController } from "../modules/v1/gig";

const baseUrl = config.SERVER.APP_URL + config.SERVER.API_BASE_URL;
let task;
let task1, task2, task3;

export class CronUtils extends BaseDao {

	constructor() {
		super();
	}

	init = async () => {
		this.startTask();
	}

	startTask = async () => {
		console.log("******  task started ****");
		task1 = cron.schedule("00 05 00 * * *", async () => {
			console.log("Task started at every 5 min for expiring gigs. But ignored and commented as per request by Abhilasha");
            // await gigController.cancelGigCron();
		}, { schedule: false });
		task1.start();
	}

}

export const cronUtils = new CronUtils();