"use strict";

const fs = require("fs");
import * as handlebars from "handlebars";

import * as config from "../config/constant";

export class TemplateUtil {

	private template: string;

	constructor(template) {
		this.template = template;
	}

	compileFile(complieData: Object) {
		return new Promise((resolve, reject) => {
			complieData["fbLink"] = config.CONSTANT.SOCIAL_LINKS.FACEBOOK;
			complieData["twitterLink"] = config.CONSTANT.SOCIAL_LINKS.TWITTER;
			complieData["instalLink"] = config.CONSTANT.SOCIAL_LINKS.INSTAGRAM;
			complieData["gsgAddress"] = config.CONSTANT.EMAIL_TEMPLATE.ADDRESS;
			fs.readFile(this.template, "utf8", (error, content) => {
				if (error)
					reject(error);
				try {
					const template = handlebars.compile(content);
					let html = template(complieData);
					resolve(html);
				} catch (error) {
					reject(error);
				}
			});
		});
	}
}