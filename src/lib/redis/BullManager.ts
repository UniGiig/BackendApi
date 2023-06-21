"use strict";

import * as config from "../../config";
import { LoginHistoryDao } from "./../../modules/v1/loginHistory/LoginHistoryDao";

const loginHistoryDao = new LoginHistoryDao();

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
		} else {
			await loginHistoryDao.removeDeviceById({ "userId": data.userId, "deviceId": data.deviceId });
		}
		done();
	});
}

export class BullManager {

	static init(params) {
		console.log("init===========================>", params, params.time - Date.now());
		switch (params.jobName) {
			case config.CONSTANT.JOB_SCHEDULER_TYPE.AUTO_SESSION_EXPIRE:
				return job1.add(params, { delay: params.time - Date.now() });
		}
	}
}