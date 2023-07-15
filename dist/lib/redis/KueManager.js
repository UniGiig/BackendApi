"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KueManager = void 0;
const config = require("../../config");
const LoginHistoryDao_1 = require("./../../modules/v1/loginHistory/LoginHistoryDao");
const loginHistoryDao = new LoginHistoryDao_1.LoginHistoryDao();
let scheduleJob;
if (config.SERVER.IS_REDIS_ENABLE) {
    const kue = require("kue");
    const Queue = kue.createQueue();
    scheduleJob = data => {
        console.log(data, data.time - Date.now());
        const job = Queue.createJob(data.jobName, data.params)
            .attempts(5)
            .delay(data.time - Date.now()) // relative to now.
            .removeOnComplete(true)
            .ttl(24 * 60 * 60 * 1000) // 1 day timestamp
            .priority("high")
            .save(function (error) {
            if (!error)
                console.log(job.id);
            else
                console.log(error);
        });
        job.on("complete", function (result) {
            console.log("Job completed with data ", result);
        }).on("failed attempt", function (errorMessage, doneAttempts) {
            console.log("Job failed");
        }).on("failed", function (errorMessage) {
            console.log("Job failed");
        }).on("progress", function (progress, data) {
            console.log("\r  job #" + job.id + " " + progress + "% complete with data ", data);
        });
    };
    Queue.process(config.CONSTANT.JOB_SCHEDULER_TYPE.AUTO_SESSION_EXPIRE, async function (job, done) {
        const { data } = job;
        console.log(config.CONSTANT.JOB_SCHEDULER_TYPE.AUTO_SESSION_EXPIRE + "===================>", data);
        if (config.SERVER.IS_SINGLE_DEVICE_LOGIN) {
            await loginHistoryDao.removeDeviceById({ "userId": data.userId });
        }
        else {
            await loginHistoryDao.removeDeviceById({ "userId": data.userId, "deviceId": data.deviceId });
        }
        done();
    });
}
class KueManager {
    static init(args) {
        scheduleJob(args);
    }
}
exports.KueManager = KueManager;
//# sourceMappingURL=KueManager.js.map