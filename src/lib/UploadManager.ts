import * as config from '../config'
import * as appUtils from "../utils/appUtils";
import { MESSAGES } from "../config/message.constant";
import { fromInstanceMetadata } from "@aws-sdk/credential-providers";
import { S3Client } from '@aws-sdk/client-s3';
import multer = require("multer");
import multerS3 = require('multer-s3');

const s3 = new S3Client({
    region: config.SERVER.S3.AWS_REGION,
    credentials: fromInstanceMetadata()
    // During production, we should uncomment the line above to use the credentials from EC2
    // I have already set up the appropiate IAM rules for it.
    // credentials: {
    //     accessKeyId: config.SERVER.S3.AWS_ACCESS_KEY,
    //     secretAccessKey: config.SERVER.S3.AWS_SECRET_KEY,
    //     sessionToken: config.SERVER.S3.AWS_SESSION_KEY,
    // }
})

export const upload = multer({
    storage: multerS3({
        s3,
        bucket: config.SERVER.S3.AWS_BUCKET,
        metadata: function (req, file, cb) {
            cb(null, {fieldName: file.fieldname});
        },
        key: function (req, file, cb) {
            cb(null, req.uploadDirName + '/' + req.uploadFileName)
        }
    })
})
