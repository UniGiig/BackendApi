"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config");
exports.MESSAGES = {
    ERROR: {
        VERSION_ALREADY_EXIST: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Version already exist.",
            "type": "VERSION_ALREADY_EXIST"
        }
    },
    SUCCESS: {
        ADD_VERSION: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "Version added successfully.",
            "type": "ADD_VERSION"
        },
        VERSION_LIST: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Version list get successfully.",
                "type": "VERSION_LIST",
                "data": data
            };
        },
        DELETE_VERSION: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Version deleted successfully.",
            "type": "DELETE_VERSION"
        },
        VERSION_DETAILS: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Version details get successfully.",
                "type": "VERSION_DETAILS",
                "data": data
            };
        },
        EDIT_VERSION: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Version edited successfully.",
            "type": "EDIT_VERSION"
        }
    }
};
//# sourceMappingURL=versionConstant.js.map