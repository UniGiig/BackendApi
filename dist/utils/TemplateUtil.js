"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateUtil = void 0;
const fs = require("fs");
const handlebars = require("handlebars");
const config = require("../config/constant");
class TemplateUtil {
    constructor(template) {
        this.template = template;
    }
    compileFile(complieData) {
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
                }
                catch (error) {
                    reject(error);
                }
            });
        });
    }
}
exports.TemplateUtil = TemplateUtil;
//# sourceMappingURL=TemplateUtil.js.map