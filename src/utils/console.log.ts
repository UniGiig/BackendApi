import { isArray } from "util";
const displayColors = true;

export let consolelog = function (identifier: string, value?: any, status?: boolean) {
    try {
        if (isArray(value)) {
            value.forEach((obj, i) => {
                if (status) {
                    console.info(displayColors ? "\x1b[31m%s\x1b[0m" : "%s", "<--------------" + identifier + "--------------" + i + "-------------->", obj);
                } else {
                    console.error(displayColors ? "\x1b[31m%s\x1b[0m" : "%s", "<--------------" + identifier + "--------------" + i + "-------------->", obj);
                }
            });
            return;
        } else {
            if (status) {
                console.info(displayColors ? "\x1b[31m%s\x1b[0m" : "%s", "<--------------" + identifier + "-------------->", value);
            } else {
                console.error(displayColors ? "\x1b[31m%s\x1b[0m" : "%s", "<--------------" + identifier + "-------------->", value);
            }
            return;
        }
    } catch (error) {
        console.log("error in consolelog", error);
        return;
    }
};