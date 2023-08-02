"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config_1 = require("../../../config");
exports.MESSAGES = {
    SUCCESS: {
        GIG_SAVED: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.CREATED,
            message: "You gig has successfully been saved.",
            type: 'GIG_SAVED'
        }
    },
    ERROR: {}
};
//# sourceMappingURL=savedGigConstant.js.map