"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cronUtils = exports.CronUtils = void 0;
const cron = require("node-cron");
const request = require("request");
const config = require("../config");
const base_1 = require("../modules/v1/base");
const baseUrl = config.SERVER.APP_URL + config.SERVER.API_BASE_URL;
let task1;
class CronUtils extends base_1.BaseDao {
    constructor() {
        super();
        this.init = async () => {
            this.startTask();
            this.directory = new Map();
        };
        this.startTask = async () => {
            console.log("******  task started ****");
            task1 = cron.schedule("00 05 00 * * *", async () => {
                console.log("Task started at every 5 min for expiring gigs. But ignored and commented as per request by Abhilasha");
                // await gigController.cancelGigCron();
            }, { scheduled: false });
            task1.start();
        };
        this.scheduleTask = async (params, task) => {
            try {
                const { key, date, title } = params;
                if (cron.validate(date)) {
                    // console.log("Date Valid")
                    const scheduledCron = cron.schedule(date, async () => {
                        console.log("Cron Task Scheduled=> ", title);
                        task();
                    }, {
                        scheduled: true,
                    });
                    this.directory.set(key, scheduledCron);
                }
                else
                    console.log("Cron Date Invalid");
            }
            catch (error) {
                console.log("Error", error);
            }
        };
        this.stopTask = (key) => {
            const task = this.directory.get(key);
            task.stop();
        };
        this.reschedule = (params, task) => {
            const { key } = params;
            this.stopTask(key);
            this.scheduleTask(params, task);
        };
        this.taskExists = (key) => this.directory.has(key);
    }
}
exports.CronUtils = CronUtils;
exports.cronUtils = new CronUtils();
//# sourceMappingURL=cron.js.map