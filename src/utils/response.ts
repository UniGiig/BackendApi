import { Response } from 'express';
import { MESSAGES } from '../config/message.constant';
import { celebrate, CelebrateError, isCelebrateError, errors } from "celebrate";
/**
 * used to send the response to the client
 * @param res 
 * @param data 
 */
export const sendResp = (res: Response, data: any) => {

    const time = Date.now() - res.locals.startTime;
    data.time = time;
    try {
        return res.status(data.statusCode).json(data);     
    } catch (er) {
        return res.status(MESSAGES.SUCCESS.SUCCESS.statusCode).json(data || {});
    }
}

/**
 * used to send the html response to the client
 * @param res 
 * @param data 
 */

export const sendHTMLResp = (res: Response, body: string) => {
    const time = Date.now() - res.locals.startTime;
    try {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write(body);
        res.end();
    } catch (er) {
        return res.status(MESSAGES.SUCCESS.SUCCESS.statusCode).json({
            statusCode: MESSAGES.SUCCESS.SUCCESS.statusCode,
            message: MESSAGES.SUCCESS.SUCCESS.message,
            type: MESSAGES.SUCCESS.SUCCESS.type,
            result: body || {},
            time
        });
    }
}

/**
 * Used to send the error responsed to the client side
 * @param res 
 * @param err 
 */
export const handleError = (res: Response<any, Record<string, any>>, err: any) => {
    console.log(err);
    const time = Date.now() - res.locals.startTime;
    try {
        
        if (isCelebrateError(err)) {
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
        } else if (err.statusCode) {
            return res.status(err.statusCode).json({
                statusCode: err.statusCode,
                message: err.message,
                type: err.type,
                result: {},
                time
            });
        } else {
            console.log(err);
            return res.status(MESSAGES.ERROR.INTERNAL_SERVER_ERROR.statusCode).json({
                statusCode: MESSAGES.ERROR.INTERNAL_SERVER_ERROR.statusCode,
                message: MESSAGES.ERROR.INTERNAL_SERVER_ERROR.message,
                type: MESSAGES.ERROR.INTERNAL_SERVER_ERROR.type,
                result: {},
                time
            });
        }
    } catch (err) {
        console.log(err);
        return res.status(MESSAGES.ERROR.INTERNAL_SERVER_ERROR.statusCode).json({
            statusCode: MESSAGES.ERROR.INTERNAL_SERVER_ERROR.statusCode,
            message: MESSAGES.ERROR.INTERNAL_SERVER_ERROR.message,
            type: MESSAGES.ERROR.INTERNAL_SERVER_ERROR.type,
            result: {},
            time
        });
    }
}