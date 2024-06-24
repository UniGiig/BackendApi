const cron = require("node-cron");
const request = require("request");
import * as config from "../config";
import { BaseDao } from "../modules/v1/base";
import { ScheduledTask, ScheduledTaskI } from "src/interface/cron";

const baseUrl = config.SERVER.APP_URL + config.SERVER.API_BASE_URL;
let task1;

export class CronUtils extends BaseDao {

	private directory: Map<string, ScheduledTask>;

	constructor() {
		super();
	}

	init = async () => {
		this.startTask();
		this.directory = new Map()
	}

	startTask = async () => {
		console.log("******  task started ****");
		task1 = cron.schedule("00 05 00 * * *", async () => {
			console.log("Task started at every 5 min for expiring gigs. But ignored and commented as per request by Abhilasha");
            // await gigController.cancelGigCron();
		}, { scheduled: false });
		task1.start();
	}

	scheduleTask = async (params: ScheduledTaskI, task: any ) => {
		try {

			const { key, date, title  } = params
			if(cron.validate(date)){
				// console.log("Date Valid")
				const scheduledCron: ScheduledTask = cron.schedule(date, async () => {
					console.log("Cron Task Scheduled=> ", title);
					task()
				}, 
				{ 
					scheduled: true,
				});

				this.directory.set(key,scheduledCron)

			}
			else console.log("Cron Date Invalid")
			
		} catch (error) {
			console.log("Error",error)
		}
	}

	stopTask = (key: string) => {
		const task = this.directory.get(key)
		task.stop()
	}

	reschedule = (params: ScheduledTaskI, task: any ) => {
		const { key } = params
		this.stopTask(key);
		this.scheduleTask(params,task)
	}

	taskExists = (key: string) => this.directory.has(key)

}

export const cronUtils = new CronUtils();