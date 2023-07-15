"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BullManager = void 0;
const config = require("../../config");
const LoginHistoryDao_1 = require("./../../modules/v1/loginHistory/LoginHistoryDao");
const loginHistoryDao = new LoginHistoryDao_1.LoginHistoryDao();
let job1;
if (config.SERVER.IS_REDIS_ENABLE) {
    const Queue = require("bull");
    job1 = new Queue("job1");
    job1.on("completed", (job, result) => {
        console.log(`Job completed with result ${result}`);
    });
    job1.process(async function (job, done) {
        let { data } = job;
        data = data.params;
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
class BullManager {
    static init(params) {
        console.log("init===========================>", params, params.time - Date.now());
        switch (params.jobName) {
            case config.CONSTANT.JOB_SCHEDULER_TYPE.AUTO_SESSION_EXPIRE:
                return job1.add(params, { delay: params.time - Date.now() });
        }
    }
}
exports.BullManager = BullManager;
//# sourceMappingURL=BullManager.js.map