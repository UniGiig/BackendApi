"use strict";

import { BaseDao } from "../base/BaseDao";
// import { settingDao } from "@modules/v1/setting/settingDao";
import * as config from "../../../config";
// import { versionDao } from "../version";

import { adminUserDao } from "../adminUser/adminUserDao";


export class BootStrap extends BaseDao {

	async bootstrapRecord() {
		let adminData = {
			"email": config.SERVER.ADMIN_CREDENTIALS.EMAIL,
			"password": config.SERVER.ADMIN_CREDENTIALS.PASSWORD,
			"name": config.SERVER.ADMIN_CREDENTIALS.NAME,
			"adminType": config.CONSTANT.ADMIN_TYPE.ADMIN
		};

		try {
			let step1 = await adminUserDao.isEmailExists(adminData);
			console.log("Is Admin Exist", step1);
			
			if (!step1) {
				adminUserDao.createAdmin(adminData);
			}

			
			// cronUtils.init();
		} catch (error) {
			return Promise.resolve();
		}
	}

}
export const bootstrap = new BootStrap();