"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleError = exports.sendHTMLResp = exports.sendResp = void 0;
const message_constant_1 = require("../config/message.constant");
const celebrate_1 = require("celebrate");
/**
 * used to send the response to the client
 * @param res
 * @param data
 */
const sendResp = (res, data) => {
    const time = Date.now() - res.locals.startTime;
    data.time = time;
    try {
        return res.status(data.statusCode).json(data);
    }
    catch (er) {
        return res.status(message_constant_1.MESSAGES.SUCCESS.SUCCESS.statusCode).json(data || {});
    }
};
exports.sendResp = sendResp;
/**
 * used to send the html response to the client
 * @param res
 * @param data
 */
const sendHTMLResp = (res, body) => {
    const time = Date.now() - res.locals.startTime;
    try {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write(body);
        res.end();
    }
    catch (er) {
        return res.status(message_constant_1.MESSAGES.SUCCESS.SUCCESS.statusCode).json({
            statusCode: message_constant_1.MESSAGES.SUCCESS.SUCCESS.statusCode,
            message: message_constant_1.MESSAGES.SUCCESS.SUCCESS.message,
            type: message_constant_1.MESSAGES.SUCCESS.SUCCESS.type,
            result: body || {},
            time
        });
    }
};
exports.sendHTMLResp = sendHTMLResp;
/**
 * Used to send the error responsed to the client side
 * @param res
 * @param err
 */
const handleError = (res, err) => {
    console.log(err);
    const time = Date.now() - res.locals.startTime;
    try {
        if ((0, celebrate_1.isCelebrateError)(err)) {
            return res.status(400).send({
                success: false,
                statusCode: 400,
                key: err.details.get("body") ? err.details.get("body").details[0].context.key : err.details.get("query").details[0].context.key,
                message: err.details.get("body") ? err.details.get("body").details[0].message.replace(/"/g, '') : err.details.get("query").details[0].message.replace(/"/g, '')
            });
        }
        if (err.statusCode && err.output) {
            return res.status(err.statusCode).json({
                statusCode: err.output.payload.statusCode,
                message: err.output.payload.message,
                type: err.output.payload.type,
                result: {},
                time
            });
        }
        else if (err.statusCode) {
            return res.status(err.statusCode).json({
                statusCode: err.statusCode,
                message: err.message,
                type: err.type,
                result: {},
                time
            });
        }
        else {
            console.log(err);
            return res.status(message_constant_1.MESSAGES.ERROR.INTERNAL_SERVER_ERROR.statusCode).json({
                statusCode: message_constant_1.MESSAGES.ERROR.INTERNAL_SERVER_ERROR.statusCode,
                message: message_constant_1.MESSAGES.ERROR.INTERNAL_SERVER_ERROR.message,
                type: message_constant_1.MESSAGES.ERROR.INTERNAL_SERVER_ERROR.type,
                result: {},
                time
            });
        }
    }
    catch (err) {
        console.log(err);
        return res.status(message_constant_1.MESSAGES.ERROR.INTERNAL_SERVER_ERROR.statusCode).json({
            statusCode: message_constant_1.MESSAGES.ERROR.INTERNAL_SERVER_ERROR.statusCode,
            message: message_constant_1.MESSAGES.ERROR.INTERNAL_SERVER_ERROR.message,
            type: message_constant_1.MESSAGES.ERROR.INTERNAL_SERVER_ERROR.type,
            result: {},
            time
        });
    }
};
exports.handleError = handleError;
//# sourceMappingURL=response.js.map