"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.consolelog = void 0;
const util_1 = require("util");
const displayColors = true;
let consolelog = function (identifier, value, status) {
    try {
        if ((0, util_1.isArray)(value)) {
            value.forEach((obj, i) => {
                if (status) {
                    console.info(displayColors ? "\x1b[31m%s\x1b[0m" : "%s", "<--------------" + identifier + "--------------" + i + "-------------->", obj);
                }
                else {
                    console.error(displayColors ? "\x1b[31m%s\x1b[0m" : "%s", "<--------------" + identifier + "--------------" + i + "-------------->", obj);
                }
            });
            return;
        }
        else {
            if (status) {
                console.info(displayColors ? "\x1b[31m%s\x1b[0m" : "%s", "<--------------" + identifier + "-------------->", value);
            }
            else {
                console.error(displayColors ? "\x1b[31m%s\x1b[0m" : "%s", "<--------------" + identifier + "-------------->", value);
            }
            return;
        }
    }
    catch (error) {
        console.log("error in consolelog", error);
        return;
    }
};
exports.consolelog = consolelog;
//# sourceMappingURL=console.log.js.map