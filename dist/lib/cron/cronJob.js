"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CronJob = void 0;
const cron = require("node-cron");
const cron_1 = require("src/interface/cron");
class CronJob {
    constructor(date, title, task) {
        this.start(date, title, task);
    }
    start(date, title, task) {
        if (cron.validate(date)) {
            // console.log("Date Valid")
            this.job = cron.schedule(date, async () => {
                this.status = cron_1.ScheduledTaskStatus.ACTIVE;
                task();
            }, {
                scheduled: true,
            });
        }
        else
            console.log("Cron Date Invalid");
    }
    stop() {
        this.job.stop();
        if (this.job && this.status === cron_1.ScheduledTaskStatus.ACTIVE) {
            this.status = cron_1.ScheduledTaskStatus.CANCELLED;
        }
    }
    getStatus() {
        return this.status;
    }
}
exports.CronJob = CronJob;
//# sourceMappingURL=cronJob.js.map