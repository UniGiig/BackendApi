"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config/constant");
exports.MESSAGES = {
    ERROR: {},
    SUCCESS: {
        CONTACT_US: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Thanks for contacting us.We will get in touch with you soon.",
                "type": "SIGNUP",
                "data": data
            };
        }
    }
};
//# sourceMappingURL=contactUsConstant.js.map