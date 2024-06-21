const cron = require("node-cron");
const request = require("request");
import * as config from "../config";
import { BaseDao } from "../modules/v1/base";
import { notificationDao } from "../modules/v1/notification";
import { gigController } from "../modules/v1/gig";
import { ScheduledTask, ScheduledTaskI } from "src/interface/cron";
import { CronJob } from "./cron/cronJob";

const baseUrl = config.SERVER.APP_URL + config.SERVER.API_BASE_URL;
let task1;

export class CronUtils extends BaseDao {

	private directory: Map<string, CronJob>;

	constructor() {
		super();
		this.directory = new Map()
	}

	init = async () => {
		this.startTask();
	}

	startTask = async () => {
		console.log("******  task started ****");
		task1 = cron.schedule("00 05 00 * * *", async () => {
			console.log("Task started at every 5 min for expiring gigs. But ignored and commented as per request by Abhilasha");
            // await gigController.cancelGigCron();
		}, { scheduled: false });
		task1.start();
	}

	scheduleTask = (params: ScheduledTaskI, task: () => void ) => {
		const { date, title, key } = params
		console.log("Scheduled Task: ", title," ==> ",date )
		const job = new CronJob(date,title,task)
		this.directory.set(key, job)
	}

	stopTask = (key: string) => {
		const task = this.directory.get(key)
		if(task){
			task.stop()
		}
	}

	rescheduleTask = (params: ScheduledTaskI, task: () => void) => {
		this.stopTask(params.key)
		this.scheduleTask(params, task)
	}

}

export const cronUtils = new CronUtils();