"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = void 0;
const config = require("../config");
const credential_providers_1 = require("@aws-sdk/credential-providers");
const client_s3_1 = require("@aws-sdk/client-s3");
const multer = require("multer");
const multerS3 = require("multer-s3");
const s3 = new client_s3_1.S3Client({
    region: config.SERVER.S3.AWS_REGION,
    credentials: (0, credential_providers_1.fromInstanceMetadata)()
    // During production, we should uncomment the line above to use the credentials from EC2
    // I have already set up the appropiate IAM rules for it.
    // credentials: {
    //     accessKeyId: config.SERVER.S3.AWS_ACCESS_KEY,
    //     secretAccessKey: config.SERVER.S3.AWS_SECRET_KEY,
    //     sessionToken: config.SERVER.S3.AWS_SESSION_KEY,
    // }
});
exports.upload = multer({
    storage: multerS3({
        s3,
        bucket: config.SERVER.S3.AWS_BUCKET,
        metadata: function (req, file, cb) {
            cb(null, { fieldName: file.fieldname });
        },
        key: function (req, file, cb) {
            cb(null, req.uploadDirName + '/' + req.uploadFileName);
        }
    })
});
//# sourceMappingURL=UploadManager.js.map