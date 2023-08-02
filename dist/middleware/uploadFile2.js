"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadFiles = exports.UploadFile = void 0;
const multer = require("multer");
const response_1 = require("../utils/response");
const config = require("../config");
const client_s3_1 = require("@aws-sdk/client-s3");
const multerS3 = require("multer-s3");
const s3 = new client_s3_1.S3Client({
    region: config.SERVER.S3.AWS_REGION,
    // credentials: fromInstanceMetadata()
    // During production, we should uncomment the line above to use the credentials from EC2
    // I have already set up the appropiate IAM rules for it.
    credentials: {
        accessKeyId: config.SERVER.S3.AWS_ACCESS_KEY,
        secretAccessKey: config.SERVER.S3.AWS_SECRET_KEY,
        sessionToken: config.SERVER.S3.AWS_SESSION_KEY,
    }
});
class UploadFile {
    constructor() {
        this.file = (uploadDirName, uploadFileName) => async (req, res, next) => {
            try {
                const storage = multerS3({
                    s3,
                    bucket: config.SERVER.S3.AWS_BUCKET,
                    metadata: function (req, file, cb) {
                        cb(null, { fieldName: file.fieldname });
                    },
                    key: function (req, file, cb) {
                        cb(null, uploadDirName + '/' + uploadFileName);
                    }
                });
                const upload = multer({ storage });
                return upload.single('pic')(req, res, () => {
                    // Remember, the middleware will call it's next function
                    // so we can inject our controller manually as the next()
                    // @ts-ignore
                    if (!req.file)
                        return res.json({ error: "ErrorMessages.invalidFiletype" });
                    next();
                });
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        };
    }
}
exports.UploadFile = UploadFile;
exports.uploadFiles = new UploadFile();
//# sourceMappingURL=uploadFile2.js.map